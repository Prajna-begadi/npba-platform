import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);

export type UserRole = 'admin' | 'student';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
  avatar_url?: string;
  created_at: string;
  is_active: boolean;
  level?: 'beginner' | 'intermediate' | 'advanced';
}

export interface Video {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnail_url: string;
  video_provider: 'youtube' | 'cloudflare';
  video_id: string;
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

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image_url: string;
  aspect: string;
  color: string;
  created_at: string;
}
