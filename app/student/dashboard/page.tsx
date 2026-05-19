'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Trophy, Video, Calendar, Bell, Play, Clock,
  ArrowRight, Award, Flame, Star, CheckCircle2,
  TrendingUp, Activity, Target, ShieldCheck
} from 'lucide-react';
import { DEMO_VIDEOS, DEMO_ANNOUNCEMENTS } from '@/lib/constants';

function formatDuration(secs: number) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const announcementColors: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  holiday: {
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    border: 'border-red-500/20',
    glow: 'shadow-red-500/5',
  },
  tournament: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    border: 'border-amber-500/20',
    glow: 'shadow-amber-500/5',
  },
  training: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/20',
    glow: 'shadow-emerald-500/5',
  },
  schedule: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    border: 'border-purple-500/20',
    glow: 'shadow-purple-500/5',
  },
};

export default function StudentOverviewPage() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const [skillsCompleted, setSkillsCompleted] = useState<string[]>([
    '6 Corner Footwork Drill',
  ]);
  const [announcements, setAnnouncements] = useState<any[]>(DEMO_ANNOUNCEMENTS);
  const [videos, setVideos] = useState<any[]>(DEMO_VIDEOS);

  useEffect(() => {
    const storedAnn = localStorage.getItem('npba_announcements');
    if (storedAnn) {
      try {
        setAnnouncements(JSON.parse(storedAnn));
      } catch (e) {
        console.error(e);
      }
    }

    const storedVid = localStorage.getItem('npba_videos');
    if (storedVid) {
      try {
        setVideos(JSON.parse(storedVid));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== 'student')) {
      router.replace('/login');
    }
  }, [isLoading, isAuthenticated, user, router]);

  const toggleSkill = (skill: string) => {
    if (skillsCompleted.includes(skill)) {
      setSkillsCompleted(skillsCompleted.filter(s => s !== skill));
    } else {
      setSkillsCompleted([...skillsCompleted, skill]);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-red-600/30 border-t-red-500 rounded-full animate-spin" />
      </div>
    );
  }

  // Calculate percentage of skills completed
  const progressPercent = Math.round((skillsCompleted.length / 3) * 100);

  return (
    <div className="space-y-8 pb-12">
      {/* Premium Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0d1a30] via-[#09111f] to-[#0d1a30] border border-white/10 p-6 md:p-8 shadow-2xl">
        <div className="absolute right-0 top-0 w-80 h-80 bg-red-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-60 h-60 bg-blue-600/5 blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-red-500" /> Active Student Account
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Welcome back, <span className="gradient-text">{user?.full_name?.split(' ')[0] ?? 'Champion'}</span>! 👋
            </h1>
            <p className="text-gray-400 text-sm max-w-xl">
              Ready to dominate the court today? Let&apos;s push your stamina, stroke precision, and court coverage to elite state selection standards.
            </p>
          </div>
          
          <div className="flex items-center gap-3 shrink-0">
            {/* Streak Counter Widget */}
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 text-amber-400 shadow-lg shadow-amber-500/5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Flame className="w-6 h-6 fill-amber-400/20 animate-[pulse_2s_infinite]" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Active Streak</p>
                <p className="text-lg font-extrabold text-white leading-tight">5 Days Training</p>
              </div>
            </div>
            {/* Class Level */}
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-gradient-to-br from-red-600/10 to-red-700/5 border border-red-500/20 text-red-400 shadow-lg shadow-red-500/5">
              <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center">
                <Star className="w-6 h-6 fill-red-400/20" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Your Level</p>
                <p className="text-lg font-extrabold text-white leading-tight">Intermediate</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Attendance Rate', value: '94%', icon: Activity, desc: 'High attendance standard', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Skill Completion', value: `${skillsCompleted.length}/3 Done`, icon: Target, desc: 'Active milestone goals', color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Completed Tutorials', value: '12 Videos', icon: Video, desc: '98% comprehension rating', color: 'text-red-400', bg: 'bg-red-500/10' },
          { label: 'Next Match Event', value: 'May 28', icon: Trophy, desc: 'State Selection Trials', color: 'text-amber-400', bg: 'bg-amber-500/10' },
        ].map((metric) => (
          <div key={metric.label} className="glass rounded-2xl p-5 hover:border-white/20 transition-all duration-300 flex items-center gap-4 group">
            <div className={`w-12 h-12 rounded-xl ${metric.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
              <metric.icon className={`w-6 h-6 ${metric.color}`} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-semibold">{metric.label}</p>
              <p className="text-xl font-bold text-white leading-tight mt-0.5">{metric.value}</p>
              <p className="text-[10px] text-gray-400 mt-1">{metric.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Training & Broadcasts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended Videos Panel */}
        <div className="lg:col-span-2 bg-[#0a1628] border border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-1">
              <h2 className="text-white font-extrabold text-lg flex items-center gap-2.5">
                <Video className="w-5 h-5 text-red-500" /> Recommended Training Videos
              </h2>
              <p className="text-xs text-gray-400">Curated lessons assigned specifically for your skills level.</p>
            </div>
            <Link
              href="/student/dashboard/videos"
              className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1 bg-red-600/10 px-3 py-1.5 rounded-xl border border-red-500/10 hover:border-red-500/30 transition-all"
            >
              Library <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {videos.slice(0, 2).map((video) => (
              <Link
                key={video.id}
                href="/student/dashboard/videos"
                className="group flex flex-col justify-between bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] rounded-2xl overflow-hidden transition-all duration-300"
              >
                {/* Simulated Thumbnail */}
                <div className="relative aspect-video bg-gradient-to-br from-[#122340] to-[#0a1428] flex items-center justify-center group-hover:scale-[1.01] transition-transform overflow-hidden">
                  {/* Subtle badminton court grid drawing */}
                  <div className="absolute inset-0 border-r border-b border-white/5 grid grid-cols-2 grid-rows-2 pointer-events-none">
                    <div className="border-r border-b border-white/5 opacity-20" />
                    <div className="border-b border-white/5 opacity-20" />
                  </div>
                  
                  {/* Glowing Play Badge */}
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-red-600 group-hover:scale-110 shadow-lg transition-all duration-300 z-10">
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-md border border-white/10">
                    {formatDuration(video.duration)}
                  </span>
                  <span className="absolute top-2 left-2 text-[9px] font-bold uppercase tracking-wider bg-red-500/20 border border-red-500/30 px-2 py-0.5 rounded-full text-red-300">
                    {video.level}
                  </span>
                </div>
                <div className="p-4">
                  <span className="text-[10px] text-red-500 font-extrabold uppercase tracking-widest">{video.category}</span>
                  <h3 className="text-white text-sm font-bold mt-1 group-hover:text-red-400 transition-colors truncate">{video.title}</h3>
                  <p className="text-gray-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">{video.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Latest Broadcasts / Announcements */}
        <div className="bg-[#0a1628] border border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-white font-extrabold text-lg flex items-center gap-2.5">
                <Bell className="w-5 h-5 text-amber-500" /> Latest Broadcasts
              </h2>
              <p className="text-xs text-gray-400">Academy updates and schedule notifications.</p>
            </div>
            
            <div className="space-y-4">
              {announcements.slice(0, 3).map((ann) => {
                const colors = announcementColors[ann.type] || announcementColors.training;
                return (
                  <div
                    key={ann.id}
                    className={`p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all shadow-md ${colors.glow}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
                        {ann.type}
                      </span>
                      <span className="text-[9px] text-gray-500 font-mono">Just Now</span>
                    </div>
                    <h4 className="text-white font-bold text-sm leading-snug">{ann.title}</h4>
                    <p className="text-gray-400 text-xs mt-1.5 leading-relaxed line-clamp-2">{ann.content}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Progress & Milestone Section */}
      <div className="bg-gradient-to-r from-red-900/20 via-[#0d1524] to-[#0a1628] border border-red-500/20 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-red-600/5 blur-3xl rounded-full" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg shadow-red-500/30">
                <Trophy className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-lg">Weekly Skill Milestones</h3>
                <p className="text-gray-400 text-xs mt-0.5">Toggle and tick checkmarks once you complete your assigned training drills.</p>
              </div>
            </div>

            {/* Glowing Custom Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-400">Milestone Progress</span>
                <span className="text-red-400">{progressPercent}% Completed</span>
              </div>
              <div className="w-full h-2.5 bg-white/5 border border-white/5 rounded-full overflow-hidden p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-red-600 to-amber-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                />
              </div>
            </div>
          </div>

          {/* Interactive Checkbox Items */}
          <div className="flex flex-col sm:flex-row gap-4">
            {[
              '6 Corner Footwork Drill',
              'Jump Smash Form Prep',
              'Backhand Clear Stamina Test'
            ].map((skill) => {
              const active = skillsCompleted.includes(skill);
              return (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all duration-300 text-xs font-semibold cursor-pointer ${
                    active
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/5'
                      : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${active ? 'text-emerald-400' : 'text-gray-500'}`} />
                  <div>
                    <p className="leading-tight">{skill}</p>
                    <p className={`text-[9px] mt-0.5 ${active ? 'text-emerald-500/80' : 'text-gray-500'}`}>
                      {active ? 'Milestone Complete' : 'Click to complete'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
