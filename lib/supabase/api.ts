import { supabase } from './client';
import type { Video, Announcement, Schedule, UserProfile } from './client';

export const api = {
  // Videos
  async getVideos(): Promise<Video[]> {
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async addVideo(video: Omit<Video, 'id' | 'created_at' | 'views'>): Promise<Video> {
    const { data, error } = await supabase
      .from('videos')
      .insert([video])
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async deleteVideo(id: string): Promise<void> {
    const { error } = await supabase
      .from('videos')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  // Announcements
  async getAnnouncements(): Promise<Announcement[]> {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    return data || [];
  },

  async addAnnouncement(announcement: Omit<Announcement, 'id' | 'created_at'>): Promise<Announcement> {
    const { data, error } = await supabase
      .from('announcements')
      .insert([announcement])
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async deleteAnnouncement(id: string): Promise<void> {
    const { error } = await supabase
      .from('announcements')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  // Schedules
  async getSchedules(): Promise<Schedule[]> {
    const { data, error } = await supabase
      .from('schedules')
      .select('*')
      .order('date', { ascending: true });
      
    if (error) throw error;
    return data || [];
  },

  async addSchedule(schedule: Omit<Schedule, 'id' | 'created_at'>): Promise<Schedule> {
    const { data, error } = await supabase
      .from('schedules')
      .insert([schedule])
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async deleteSchedule(id: string): Promise<void> {
    const { error } = await supabase
      .from('schedules')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  // Users / Students
  async getStudents(): Promise<UserProfile[]> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'student')
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    return data || [];
  },

  async toggleUserStatus(userId: string, isActive: boolean): Promise<void> {
    const { error } = await supabase
      .from('profiles')
      .update({ is_active: isActive })
      .eq('id', userId);
      
    if (error) throw error;
  },

  async updateUserLevel(userId: string, level: string): Promise<void> {
    const { error } = await supabase
      .from('profiles')
      .update({ level })
      .eq('id', userId);
      
    if (error) throw error;
  },

  // Gallery
  async getGalleryItems(): Promise<any[]> {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async addGalleryItem(item: any): Promise<void> {
    const { error } = await supabase.from('gallery').insert(item);
    if (error) throw error;
  },

  async deleteGalleryItem(id: string): Promise<void> {
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (error) throw error;
  },

  async uploadGalleryImage(file: File): Promise<string> {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('gallery')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('gallery')
      .getPublicUrl(filePath);

    return data.publicUrl;
  }
};
