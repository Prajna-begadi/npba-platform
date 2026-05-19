'use client';

import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, Play, Clock, Sparkles } from 'lucide-react';

const batchWatchStats = [
  { batch: 'Advanced Prep', students: 18, avgHours: 5.4, pct: 100 },
  { batch: 'Intermediate Training', students: 24, avgHours: 3.8, pct: 70 },
  { batch: 'Beginner Coaching', students: 22, avgHours: 2.1, pct: 39 },
  { batch: 'Kids Coaching', students: 20, avgHours: 1.5, pct: 27 },
];

const topVideos = [
  { title: 'Power Smash Technique', views: 189, category: 'Smash' },
  { title: 'Basic Footwork Patterns', views: 245, category: 'Footwork' },
  { title: 'Singles Match Strategy', views: 156, category: 'Match Strategy' },
  { title: 'Court Agility Training', views: 421, category: 'Fitness' },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-red-500" /> Academy Performance Analytics
        </h1>
        <p className="text-gray-400 text-sm mt-1">Real-time statistics on student engagements, video progression, and batches.</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core engagement metrics */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
          <h2 className="text-white font-bold text-base flex items-center gap-2">
            <Users className="w-5 h-5 text-red-400" /> Watch Engagement by Batch
          </h2>

          <div className="space-y-4">
            {batchWatchStats.map((item, index) => (
              <div key={item.batch} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white font-medium">{item.batch}</span>
                  <span className="text-gray-400">{item.avgHours} hrs avg / week ({item.students} students)</span>
                </div>
                <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="bg-gradient-to-r from-red-600 to-amber-500 h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing videos */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-white font-bold text-base flex items-center gap-2 mb-5">
            <Play className="w-5 h-5 text-red-400" /> Top Tutorials
          </h2>
          <div className="space-y-4">
            {topVideos.map((video, idx) => (
              <div key={video.title} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-sm shrink-0">
                  #{idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{video.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{video.category}</p>
                </div>
                <span className="text-xs text-gray-400 shrink-0 font-semibold">{video.views} views</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analytics Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Weekly Active Rate', value: '82%', desc: 'Students logged in last 7 days', icon: TrendingUp },
          { label: 'Avg. Course Progress', value: '46%', desc: 'Video completions rate', icon: Sparkles },
          { label: 'Video Resource Views', value: '2,248', desc: 'Cumulative total views', icon: Play },
        ].map((c) => (
          <div key={c.label} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-gray-500 font-medium">{c.label}</span>
              <c.icon className="w-4 h-4 text-red-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">{c.value}</p>
            <p className="text-gray-400 text-xs mt-1.5">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
