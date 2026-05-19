import { supabase, type UserRole } from './client';
export type { UserRole };

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function getUserRole(userId: string): Promise<UserRole> {
  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .single();

  if (error) return 'student';
  return data?.role || 'student';
}

export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) return null;
  return data;
}

export async function updateLastLogin(userId: string) {
  await supabase
    .from('profiles')
    .update({ last_login: new Date().toISOString() })
    .eq('id', userId);
}

// Demo auth for when Supabase is not configured
export function isDemoMode(): boolean {
  return !process.env.NEXT_PUBLIC_SUPABASE_URL || 
         process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://placeholder.supabase.co';
}

export interface DemoUser {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
}

export const DEMO_USERS: Record<string, DemoUser> = {
  admin: {
    id: 'demo-admin-001',
    email: 'admin@npba.in',
    role: 'admin',
    full_name: 'NPBA Admin',
  },
  student: {
    id: 'demo-student-001',
    email: 'student@npba.in',
    role: 'student',
    full_name: 'Demo Student',
  },
};

export function demoSignIn(role: UserRole): DemoUser {
  return DEMO_USERS[role];
}
