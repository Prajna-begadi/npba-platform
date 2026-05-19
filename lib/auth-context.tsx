'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { isDemoMode, demoSignIn, DemoUser, UserRole } from '@/lib/supabase/auth';
import { supabase } from '@/lib/supabase/client';

interface AuthState {
  user: DemoUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Pre-authorized demo emails representing students who joined and active admins
const ALLOWED_DEMO_EMAILS = [
  'admin@npba.in',
  'student@npba.in',
  'nischitha@npba.in',
  'coach@npba.in',
  'prajna@npba.in',
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  });

  const logout = useCallback(async () => {
    localStorage.removeItem('npba_user');
    localStorage.removeItem('npba_session_id');
    if (!isDemoMode()) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Supabase signout failed', err);
      }
    }
    setState({ user: null, isLoading: false, isAuthenticated: false });
  }, []);

  // Session verification effect (runs periodically to enforce single device session limit)
  useEffect(() => {
    if (!state.isAuthenticated || !state.user) return;

    const checkSession = async () => {
      const userId = state.user?.id;
      if (!userId) return;

      const localSessionId = localStorage.getItem('npba_session_id');

      if (isDemoMode()) {
        // DEMO MODE: Enforce single session via shared localStorage registry
        const activeSessionsStr = localStorage.getItem('npba_active_sessions');
        if (activeSessionsStr) {
          try {
            const activeSessions = JSON.parse(activeSessionsStr);
            const currentActiveSessionId = activeSessions[userId];
            if (currentActiveSessionId && currentActiveSessionId !== localSessionId) {
              // Redirect client to login page with reason
              await logout();
              window.location.href = '/login?reason=session_expired';
            }
          } catch (e) {
            console.error('Demo session check error', e);
          }
        }
      } else {
        // REAL SUPABASE MODE: Query profile database record to verify session ID
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('current_session_id, is_active')
            .eq('id', userId)
            .single();

          if (error) throw error;

          if (data) {
            // Verify if user account is deactivated
            if (!data.is_active) {
              await logout();
              window.location.href = '/login?reason=deactivated';
              return;
            }

            // Verify if another device logged in (different session ID)
            if (data.current_session_id && data.current_session_id !== localSessionId) {
              await logout();
              window.location.href = '/login?reason=session_expired';
            }
          }
        } catch (err) {
          console.warn('Database session check failed, skipping validation...', err);
        }
      }
    };

    // Immediate check
    checkSession();

    // Check every 3.5 seconds
    const intervalId = setInterval(checkSession, 3500);
    return () => clearInterval(intervalId);
  }, [state.isAuthenticated, state.user, logout]);

  useEffect(() => {
    // Check for existing session on page mount
    const stored = typeof window !== 'undefined' ? localStorage.getItem('npba_user') : null;
    if (stored) {
      try {
        const user = JSON.parse(stored) as DemoUser;
        setState({ user, isLoading: false, isAuthenticated: true });
      } catch {
        setState({ user: null, isLoading: false, isAuthenticated: false });
      }
    } else {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = useCallback(async (email: string, password: string, role: UserRole) => {
    setState(prev => ({ ...prev, isLoading: true }));
    const formattedEmail = email.trim().toLowerCase();
    
    // Generate a unique session ID
    const sessionId = `sess_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;

    if (isDemoMode()) {
      // 1. Authorize: Only pre-approved emails can log in
      if (!ALLOWED_DEMO_EMAILS.includes(formattedEmail)) {
        setState(prev => ({ ...prev, isLoading: false }));
        throw new Error('Access Denied: This email is not registered in our academy database. Please contact GM Nischitha to join.');
      }

      // 2. Map user role simulation
      const isRoleAdmin = formattedEmail === 'admin@npba.in';
      if (role === 'admin' && !isRoleAdmin) {
        setState(prev => ({ ...prev, isLoading: false }));
        throw new Error('Access Denied: You are not registered as an administrator.');
      }
      if (role === 'student' && isRoleAdmin) {
        setState(prev => ({ ...prev, isLoading: false }));
        throw new Error('Access Denied: Please use the Administrator portal to log in.');
      }

      const demoUser = demoSignIn(role);
      // Simulate dynamic name if it's not the generic fallback
      if (formattedEmail !== 'student@npba.in' && formattedEmail !== 'admin@npba.in') {
        demoUser.email = formattedEmail;
        demoUser.full_name = formattedEmail.split('@')[0].replace('.', ' ').toUpperCase();
        demoUser.id = `demo-${role}-${formattedEmail.split('@')[0]}`;
      }

      // 3. Register session in local registry
      const activeSessionsStr = localStorage.getItem('npba_active_sessions') || '{}';
      try {
        const activeSessions = JSON.parse(activeSessionsStr);
        activeSessions[demoUser.id] = sessionId;
        localStorage.setItem('npba_active_sessions', JSON.stringify(activeSessions));
      } catch {
        localStorage.setItem('npba_active_sessions', JSON.stringify({ [demoUser.id]: sessionId }));
      }

      localStorage.setItem('npba_user', JSON.stringify(demoUser));
      localStorage.setItem('npba_session_id', sessionId);
      setState({ user: demoUser, isLoading: false, isAuthenticated: true });
      return;
    }

    // Real Supabase authentication
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: formattedEmail, password });
      if (error) throw error;

      if (!data.user) throw new Error('No user data returned from authentication server.');

      // Fetch user profile status and role mapping
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();

      if (profileError) {
        throw new Error('Access Denied: Registration profile not found. Contact academy support.');
      }

      // Enforce active authorization status check
      if (!profile.is_active) {
        throw new Error('Access Denied: Your account is inactive. Please make sure you have joined the academy.');
      }

      // Enforce role type mismatch checks
      if (profile.role !== role) {
        throw new Error(`Access Denied: Incorrect login portal. You are registered as a ${profile.role}.`);
      }

      const user: DemoUser = {
        id: data.user.id,
        email: data.user.email || formattedEmail,
        role,
        full_name: profile.full_name || formattedEmail.split('@')[0],
      };

      // Register session token in remote database record to enforce single session limit
      const { error: sessionUpdateError } = await supabase
        .from('profiles')
        .update({
          current_session_id: sessionId,
          last_login: new Date().toISOString()
        })
        .eq('id', data.user.id);

      if (sessionUpdateError) {
        console.warn('Failed to update session ID on database profile', sessionUpdateError);
      }

      localStorage.setItem('npba_user', JSON.stringify(user));
      localStorage.setItem('npba_session_id', sessionId);
      setState({ user, isLoading: false, isAuthenticated: true });
    } catch (error: any) {
      setState(prev => ({ ...prev, isLoading: false }));
      throw error;
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
