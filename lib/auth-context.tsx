'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { supabase } from '@/lib/supabase/client';
import type { UserProfile, UserRole } from '@/lib/supabase/client';

interface AuthState {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  });

  // Flag to suppress onAuthStateChange during an active login attempt,
  // preventing race conditions between the listener and the login function.
  const isLoggingIn = useRef(false);

  const fetchProfile = async (userId: string): Promise<UserProfile | null> => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error fetching profile:', JSON.stringify({
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        }));
        return null;
      }
      return data as UserProfile;
    } catch (err) {
      console.error('Unexpected error fetching profile:', err);
      return null;
    }
  };

  // Initialize auth state on mount (handles page refresh with existing session)
  useEffect(() => {
    let mounted = true;

    async function initializeAuth() {
      console.log('[Auth] Starting initializeAuth...');
      try {
        console.log('[Auth] Fetching session...');
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('[Auth] Session error:', sessionError);
        }
        
        console.log('[Auth] Session fetched:', session ? 'Found user' : 'No session');

        if (!mounted) {
          console.log('[Auth] Component unmounted, aborting.');
          return;
        }

        if (session?.user) {
          console.log('[Auth] Fetching profile for user:', session.user.id);
          const profile = await fetchProfile(session.user.id);
          console.log('[Auth] Profile fetched:', profile ? 'Success' : 'Null');
          
          if (mounted) {
            setState({
              user: profile,
              isLoading: false,
              isAuthenticated: !!profile && profile.is_active,
            });
            console.log('[Auth] State updated with user');
          }
        } else {
          if (mounted) {
            setState({ user: null, isLoading: false, isAuthenticated: false });
            console.log('[Auth] State updated with no user');
          }
        }
      } catch (err) {
        console.error('[Auth] FATAL ERROR in initializeAuth:', err);
        if (mounted) {
          setState({ user: null, isLoading: false, isAuthenticated: false });
        }
      }
    }

    initializeAuth();

    // Listen for auth changes (e.g. tab switches, token refresh, external sign-out)
    // but NOT during an active login (handled by the login function itself)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted || isLoggingIn.current) return;

      if (event === 'SIGNED_IN' && session?.user) {
        const profile = await fetchProfile(session.user.id);
        if (mounted) {
          setState({
            user: profile,
            isLoading: false,
            isAuthenticated: !!profile && profile.is_active,
          });
        }
      } else if (event === 'SIGNED_OUT') {
        if (mounted) {
          setState({ user: null, isLoading: false, isAuthenticated: false });
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = useCallback(async (email: string, password: string, role: UserRole) => {
    setState(prev => ({ ...prev, isLoading: true }));
    // Suppress the auth state listener during login to avoid race conditions
    isLoggingIn.current = true;

    try {
      const formattedEmail = email.trim().toLowerCase();

      const { data, error } = await supabase.auth.signInWithPassword({
        email: formattedEmail,
        password,
      });

      if (error) {
        throw new Error(error.message || 'Invalid email or password.');
      }
      if (!data.user) {
        throw new Error('No user data returned from authentication server.');
      }

      const profile = await fetchProfile(data.user.id);

      if (!profile) {
        await supabase.auth.signOut();
        throw new Error(
          'Access Denied: Your account profile was not found in the database. ' +
          'Please contact your academy administrator to ensure your profile exists.'
        );
      }

      if (!profile.is_active) {
        await supabase.auth.signOut();
        throw new Error('Access Denied: Your account is currently inactive. Please contact the academy administrator.');
      }

      if (profile.role !== role) {
        await supabase.auth.signOut();
        throw new Error(`Access Denied: Wrong login portal. You are registered as a "${profile.role}". Please use the ${profile.role} login tab.`);
      }

      // Update last login timestamp
      supabase
        .from('profiles')
        .update({ last_login: new Date().toISOString() })
        .eq('id', data.user.id)
        .then(() => {}); // fire-and-forget

      setState({ user: profile, isLoading: false, isAuthenticated: true });
    } catch (error: any) {
      setState(prev => ({ ...prev, isLoading: false }));
      throw error; // re-throw so the login page can display the error
    } finally {
      // Re-enable the auth state listener after a small delay
      // to allow any pending state changes to settle
      setTimeout(() => {
        isLoggingIn.current = false;
      }, 500);
    }
  }, []);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setState({ user: null, isLoading: false, isAuthenticated: false });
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
