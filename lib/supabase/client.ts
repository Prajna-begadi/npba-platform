import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserRole = 'admin' | 'student';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
  avatar_url?: string;
  created_at: string;
  last_login: string;
  is_active: boolean;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnail_url: string;
  video_url: string;
  duration: number;
  created_at: string;
  views: number;
  level: 'beginner' | 'intermediate' | 'advanced';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'holiday' | 'tournament' | 'training' | 'schedule';
  created_at: string;
  is_active: boolean;
}

export interface Schedule {
  id: string;
  title: string;
  description: string;
  date: string;
  time_start: string;
  time_end: string;
  location: string;
  batch: string;
}

export interface WatchProgress {
  id: string;
  user_id: string;
  video_id: string;
  progress: number;
  completed: boolean;
  last_watched: string;
}
