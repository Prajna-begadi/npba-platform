'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VIDEO_CATEGORIES } from '@/lib/constants';
import { api } from '@/lib/supabase/api';
import type { Video } from '@/lib/supabase/client';
import {
  Play, Eye, Search, Filter, Sparkles,
  CheckCircle2, ChevronRight, X, Video as VideoIcon, ShieldAlert
} from 'lucide-react';

function formatDuration(secs: number) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const levelBadge: Record<string, string> = {
  beginner: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  intermediate: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  advanced: 'bg-red-500/20 text-red-300 border-red-500/30',
};

export default function StudentVideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [completedVideos, setCompletedVideos] = useState<string[]>([]);
  
  // Security: Simulate server-side enrollment check
  const [isEnrolled] = useState(true);

  useEffect(() => {
    const savedCompleted = localStorage.getItem('npba_completed_videos');
    if (savedCompleted) {
      setCompletedVideos(JSON.parse(savedCompleted));
    }
    
    const fetchVideos = async () => {
      setIsLoading(true);
      try {
        const data = await api.getVideos();
        // SECURITY: We already don't store raw urls or expose them if not needed, 
        // but let's just use the returned videos as is since RLS handles access.
        setVideos(data);
      } catch (err) {
        console.error("Failed to load videos:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchVideos();
  }, []);

  const filtered = videos.filter((v) => {
    const matchesSearch = v.title.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || v.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleMarkCompleted = (videoId: string) => {
    let newCompleted;
    if (completedVideos.includes(videoId)) {
      newCompleted = completedVideos.filter(id => id !== videoId);
    } else {
      newCompleted = [...completedVideos, videoId];
    }
    setCompletedVideos(newCompleted);
    localStorage.setItem('npba_completed_videos', JSON.stringify(newCompleted));
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <VideoIcon className="w-6 h-6 text-red-500" /> Training Library
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Access your stroke drills, court strategies, fitness assessments, and matches analysis.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-gray-400 font-semibold shrink-0">
          <Sparkles className="w-4 h-4 text-amber-400" /> {videos.length} Drills Available
        </div>
      </div>

      {/* Advanced Search & Filter */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search exercises, shot tutorials, tactical guides..."
            className="w-full pl-12 pr-4 py-3 bg-[#0a1628] border border-white/10 rounded-2xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all shadow-inner"
          />
        </div>
        
        {/* Horizontal Category Badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin w-full">
          <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5 shrink-0">
            <Filter className="w-3.5 h-3.5 text-gray-500 ml-2" />
            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider mr-2">Category:</span>
            {['All', ...VIDEO_CATEGORIES].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((video, i) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => setActiveVideo(video)}
            className="bg-[#0a1628] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 hover:bg-white/[0.03] transition-all duration-300 group cursor-pointer flex flex-col justify-between shadow-xl"
          >
            <div>
              {/* Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-[#122340] to-[#080f1c] flex items-center justify-center overflow-hidden">
                {video.thumbnail_url && (
                  <img src={video.thumbnail_url} alt={video.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                )}
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-red-600 group-hover:scale-110 shadow-xl transition-all duration-300 z-10">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </div>
                <span className="absolute bottom-2.5 right-2.5 bg-black/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded border border-white/10">
                  {formatDuration(video.duration)}
                </span>
                <span className={`absolute top-2.5 left-2.5 text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border capitalize ${levelBadge[video.level]}`}>
                  {video.level}
                </span>
              </div>

              {/* Video Info */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-red-500 font-extrabold uppercase tracking-widest">{video.category}</span>
                  {completedVideos.includes(video.id) && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" /> Completed
                    </span>
                  )}
                </div>
                <h3 className="text-white text-base font-bold mt-1 group-hover:text-red-400 transition-colors truncate">{video.title}</h3>
                <p className="text-gray-400 text-xs mt-2 line-clamp-2 leading-relaxed">{video.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border-t border-white/5 text-gray-500 text-xs font-semibold bg-white/[0.01]">
              <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{video.views} watched</span>
              <span className="text-red-400 flex items-center gap-1 group-hover:text-red-300">
                Start Session <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#0a1628] rounded-3xl border border-white/5">
          <p className="text-gray-500 font-medium">No training tutorials found matching criteria.</p>
        </div>
      ) : null}

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <>
            <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#0a1628] border border-white/10 rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl relative z-50 flex flex-col lg:flex-row"
              >
                {/* Left: YouTube Player */}
                <div className="flex-1 bg-black aspect-video lg:aspect-auto lg:h-[550px] relative flex flex-col justify-center overflow-hidden">
                  
                  {isEnrolled ? (
                    <iframe 
                      src={`https://www.youtube-nocookie.com/embed/${activeVideo.video_id}?modestbranding=1&rel=0&showinfo=0&autoplay=1`}
                      className="w-full h-full border-0 absolute inset-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-red-900/20 to-black text-center">
                      <ShieldAlert className="w-12 h-12 text-red-500 mb-4" />
                      <h2 className="text-white text-xl font-bold mb-2">Access Denied</h2>
                      <p className="text-gray-400 text-sm">You are not actively enrolled in this course module. Please contact support or upgrade your membership.</p>
                    </div>
                  )}

                  <button
                    onClick={() => setActiveVideo(null)}
                    className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 hover:bg-white/10 transition-all z-20 pointer-events-auto"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>

                {/* Right: Info Panel */}
                <div className="w-full lg:w-80 p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/5 bg-[#070f1c] lg:h-[550px] overflow-y-auto">
                  <div className="space-y-4">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border capitalize ${levelBadge[activeVideo.level]}`}>
                      {activeVideo.level}
                    </span>
                    <div>
                      <h3 className="text-white font-extrabold text-lg leading-snug">{activeVideo.title}</h3>
                      <p className="text-gray-500 text-xs mt-1">{activeVideo.category} &bull; {formatDuration(activeVideo.duration)}</p>
                    </div>
                    <div className="w-full h-[1px] bg-white/5" />
                    <p className="text-gray-400 text-sm leading-relaxed">{activeVideo.description}</p>
                    
                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-gray-400">
                      <p className="font-bold text-gray-300">Coach Assignment Notes:</p>
                      <p className="mt-1 leading-relaxed">Focus closely on the backswing rotation and early wrist loading. Log 15 repetition sets in your workout journal.</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 space-y-3">
                    <button 
                      onClick={() => handleMarkCompleted(activeVideo.id)}
                      className={`w-full py-3 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg ${
                        completedVideos.includes(activeVideo.id)
                          ? 'bg-white/5 border border-white/10 text-emerald-400 hover:bg-white/10'
                          : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white shadow-emerald-500/10'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" /> 
                      {completedVideos.includes(activeVideo.id) ? 'Drill Completed (Click to undo)' : 'Mark Drill Completed'}
                    </button>
                    <button
                      onClick={() => setActiveVideo(null)}
                      className="w-full py-2.5 border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white font-semibold rounded-xl text-xs transition-all cursor-pointer"
                    >
                      Close Player
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="fixed inset-0 bg-black/40 z-45" onClick={() => setActiveVideo(null)} />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
