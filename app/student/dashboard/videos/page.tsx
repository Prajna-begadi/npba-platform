'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DEMO_VIDEOS, VIDEO_CATEGORIES } from '@/lib/constants';
import {
  Play, Clock, Eye, Search, Filter, Sparkles,
  CheckCircle2, ChevronRight, X, Volume2, Maximize,
  Settings, SkipForward, Pause, RefreshCw, Video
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
  const [videos, setVideos] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState<any | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [playProgress, setPlayProgress] = useState(25);

  useEffect(() => {
    const stored = localStorage.getItem('npba_videos');
    if (stored) {
      try {
        setVideos(JSON.parse(stored));
      } catch {
        setVideos(DEMO_VIDEOS);
      }
    } else {
      setVideos(DEMO_VIDEOS);
      localStorage.setItem('npba_videos', JSON.stringify(DEMO_VIDEOS));
    }
  }, []);

  const filtered = videos.filter((v) => {
    const matchesSearch = v.title.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || v.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Video className="w-6 h-6 text-red-500" /> Training Library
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
            onClick={() => {
              setActiveVideo(video);
              setIsPlaying(false);
              setPlayProgress(15);
            }}
            className="bg-[#0a1628] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 hover:bg-white/[0.03] transition-all duration-300 group cursor-pointer flex flex-col justify-between shadow-xl"
          >
            <div>
              {/* Tactical Court Pattern Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-[#122340] to-[#080f1c] flex items-center justify-center overflow-hidden">
                {/* Court Diagram Lines */}
                <div className="absolute inset-0 opacity-10 border border-white grid grid-cols-3 grid-rows-3 pointer-events-none" />
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/20 -translate-y-1/2 pointer-events-none" />
                <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/20 -translate-x-1/2 pointer-events-none" />

                {/* Shuttlecock Flight path graphic */}
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
                  <path d="M 20 120 Q 150 20 280 120" stroke="red" strokeWidth="2" strokeDasharray="5,5" fill="none" />
                  <circle cx="280" cy="120" r="4" fill="yellow" />
                </svg>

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
                <span className="text-[10px] text-red-500 font-extrabold uppercase tracking-widest">{video.category}</span>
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

      {filtered.length === 0 && (
        <div className="text-center py-20 bg-[#0a1628] rounded-3xl border border-white/5">
          <p className="text-gray-500 font-medium">No training tutorials found matching criteria.</p>
        </div>
      )}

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
                {/* Left: Interactive Video Player Simulator */}
                <div className="flex-1 bg-black aspect-video lg:aspect-auto lg:h-[550px] relative flex flex-col justify-end overflow-hidden group/player">
                  
                  {/* Video Body Content - Simulated Court Animation */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-[#09152b] via-black to-[#050b14]">
                    {/* Simulated Court diagram with coordinates */}
                    <div className="relative w-4/5 h-2/3 border border-white/10 rounded-lg flex items-center justify-center opacity-30">
                      <div className="absolute inset-0 grid grid-cols-2 grid-rows-1">
                        <div className="border-r border-white/20" />
                        <div className="border-l border-white/20" />
                      </div>
                      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-red-500/50" />
                      {/* Interactive player movement point */}
                      <motion.div
                        animate={{
                          x: isPlaying ? [0, 40, -50, 20, 0] : 0,
                          y: isPlaying ? [0, -30, 20, -10, 0] : 0,
                        }}
                        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                        className="w-4 h-4 rounded-full bg-red-500 absolute shadow-[0_0_12px_rgba(239,68,68,0.8)] border-2 border-white"
                      />
                      {/* Coach advice tooltip */}
                      <div className="absolute top-3 left-3 text-[9px] font-mono text-gray-500">TACTICAL COURT GRID ENVELOPE</div>
                    </div>

                    {!isPlaying && (
                      <button
                        onClick={() => setIsPlaying(true)}
                        className="absolute w-20 h-20 rounded-full bg-red-600/20 border-2 border-red-500/50 flex items-center justify-center hover:scale-110 hover:bg-red-600 hover:border-red-600 transition-all duration-300 group cursor-pointer z-20 shadow-2xl"
                      >
                        <Play className="w-8 h-8 text-white fill-white ml-1 group-hover:scale-105 transition-transform" />
                      </button>
                    )}
                  </div>

                  {/* Header overlay */}
                  <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between text-white z-10 opacity-0 group-hover/player:opacity-100 transition-opacity duration-300">
                    <span className="text-xs font-semibold truncate max-w-xs">{activeVideo.title}</span>
                    <button
                      onClick={() => setActiveVideo(null)}
                      className="p-2 rounded-xl bg-black/60 hover:bg-white/10 transition-all"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Media Controls Bar */}
                  <div className="relative z-10 p-4 bg-gradient-to-t from-black/90 via-black/70 to-transparent flex flex-col gap-3 opacity-90 group-hover/player:opacity-100 transition-opacity">
                    {/* Scrub Bar */}
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-gray-400 font-mono">01:15</span>
                      <div
                        className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden cursor-pointer relative group/scrub"
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const percent = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                          setPlayProgress(percent);
                        }}
                      >
                        <div
                          className="h-full bg-red-600 rounded-full shadow-[0_0_8px_rgba(220,38,38,0.8)]"
                          style={{ width: `${playProgress}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">{formatDuration(activeVideo.duration)}</span>
                    </div>

                    {/* Buttons Row */}
                    <div className="flex items-center justify-between text-white text-sm">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="hover:text-red-500 transition-colors cursor-pointer"
                        >
                          {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                        </button>
                        <button className="hover:text-red-500 transition-colors"><SkipForward className="w-4 h-4" /></button>
                        <button
                          onClick={() => setPlayProgress(0)}
                          className="hover:text-red-500 transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        {/* Volume */}
                        <div className="flex items-center gap-2">
                          <Volume2 className="w-4 h-4 text-gray-400" />
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={volume}
                            onChange={(e) => setVolume(Number(e.target.value))}
                            className="w-16 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-red-500"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-gray-400">
                        <span className="text-[10px] font-mono border border-white/10 px-1.5 py-0.5 rounded bg-white/5">1080p HD</span>
                        <button className="hover:text-white"><Settings className="w-4 h-4" /></button>
                        <button className="hover:text-white"><Maximize className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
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
                    <button className="w-full py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10">
                      <CheckCircle2 className="w-4 h-4" /> Mark Drill Completed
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
