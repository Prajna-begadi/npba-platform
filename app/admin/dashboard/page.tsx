'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Users, Video, Bell, Calendar, TrendingUp,
  ArrowUpRight, Play, Clock, Eye,
} from 'lucide-react';
import { DEMO_VIDEOS, DEMO_ANNOUNCEMENTS } from '@/lib/constants';

// Stat cards will be dynamically constructed inside the component

function formatDuration(secs: number) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const announcementColors: Record<string, string> = {
  holiday: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  tournament: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  training: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  schedule: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
};

export default function AdminOverviewPage() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  const [videos, setVideos] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { api } = await import('@/lib/supabase/api');
        const [vids, anns, schs, studs] = await Promise.all([
          api.getVideos(),
          api.getAnnouncements(),
          api.getSchedules(),
          api.getStudents(),
        ]);
        setVideos(vids);
        setAnnouncements(anns);
        setSchedules(schs);
        setStudents(studs);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      }
    };
    if (isAuthenticated) fetchData();
  }, [isAuthenticated]);

  const statCards = [
    { label: 'Total Students', value: students.length.toString() || '0', change: 'Registered', icon: Users, color: 'from-blue-500 to-blue-600' },
    { label: 'Training Videos', value: videos.length.toString(), change: 'Library', icon: Video, color: 'from-red-500 to-red-700' },
    { label: 'Announcements', value: announcements.length.toString(), change: 'Active', icon: Bell, color: 'from-amber-500 to-orange-500' },
    { label: 'Scheduled Sessions', value: schedules.length.toString() || '0', change: 'This Week', icon: Calendar, color: 'from-emerald-500 to-green-600' },
  ];

  // Calculate real metrics for Quick Stats
  const avgWatchTime = videos.length > 0 
    ? Math.round(videos.reduce((acc, v) => acc + (v.duration || 0), 0) / videos.length / 60) + ' min'
    : '0 min';

  const mostWatched = videos.length > 0
    ? videos.reduce((prev, current) => (prev.views > current.views) ? prev : current)?.title
    : 'N/A';

  const activeThisWeek = students.filter(s => {
    if (!s.last_login) return false;
    const loginDate = new Date(s.last_login);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return loginDate >= weekAgo;
  }).length;

  // We find the most common batch in schedules
  const batchCounts: Record<string, number> = {};
  schedules.forEach(s => {
    if (s.batch) batchCounts[s.batch] = (batchCounts[s.batch] || 0) + 1;
  });
  const topBatch = Object.keys(batchCounts).length > 0 
    ? Object.keys(batchCounts).reduce((a, b) => batchCounts[a] > batchCounts[b] ? a : b)
    : 'N/A';

  // Auth guard — redirect if not authenticated as admin
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== 'admin')) {
      window.location.href = '/login';
    }
  }, [isLoading, isAuthenticated, user]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-red-600/30 border-t-red-500 rounded-full animate-spin" />
      </div>
    );
  }

  // Don't render dashboard content until we're sure the user is authenticated
  if (!isAuthenticated || user?.role !== 'admin') {
    return null;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Welcome back, {user?.full_name?.split(' ')[0] ?? 'Admin'} 👋
          </h1>
          <p className="text-gray-400 mt-1 text-sm">
            Here&apos;s what&apos;s happening at NPBA today.
          </p>
        </div>
        <Link
          href="/admin/dashboard/upload"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20"
        >
          <Video className="w-4 h-4" /> Upload Video
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.08] transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-full">
                {stat.change}
              </span>
            </div>
            <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Videos */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <Video className="w-4 h-4 text-red-400" /> Recent Videos
            </h2>
            <Link href="/admin/dashboard/videos" className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {videos.slice(0, 5).map((video) => (
              <div key={video.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-600/20 to-red-700/20 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:border-red-500/40 transition-all">
                  <Play className="w-4 h-4 text-red-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{video.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{video.category}</p>
                </div>
                <div className="flex items-center gap-3 text-gray-500 text-xs shrink-0">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{video.views}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDuration(video.duration)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-400" /> Announcements
            </h2>
            <Link href="/admin/dashboard/announcements" className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
              Manage <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {announcements.slice(0, 4).map((ann) => (
              <div key={ann.id} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-all">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${announcementColors[ann.type]}`}>
                    {ann.type}
                  </span>
                </div>
                <p className="text-white text-sm font-medium leading-snug">{ann.title}</p>
                <p className="text-gray-500 text-xs mt-1">{ann.created_at}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="bg-gradient-to-r from-red-600/10 to-red-700/5 border border-red-500/20 rounded-2xl p-5 flex flex-wrap gap-6 items-center">
        <TrendingUp className="w-6 h-6 text-red-400 shrink-0" />
        <div className="flex flex-wrap gap-8">
          {[
            { label: 'Avg. Video Length', value: avgWatchTime },
            { label: 'Most Watched', value: mostWatched },
            { label: 'Active This Week', value: `${activeThisWeek} students` },
            { label: 'Top Scheduled Batch', value: topBatch },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-xs text-gray-400">{s.label}</p>
              <p className="text-white font-semibold text-sm mt-0.5">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
