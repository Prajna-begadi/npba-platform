'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Upload, Film, Link as LinkIcon, Plus, X, Sparkles, CheckCircle } from 'lucide-react';
import { VIDEO_CATEGORIES } from '@/lib/constants';

export default function UploadVideoPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>(VIDEO_CATEGORIES[0]);
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [duration, setDuration] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newVideo = {
      id: `vid-${Date.now()}`,
      title,
      description,
      category,
      thumbnail_url: thumbnailUrl || '/thumbnails/footwork.jpg',
      video_url: videoUrl || '#',
      duration: parseInt(duration) || 600,
      created_at: new Date().toISOString().split('T')[0],
      views: 0,
      level,
    };

    // Save to localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('npba_videos');
      let currentVideos = [];
      if (stored) {
        try {
          currentVideos = JSON.parse(stored);
        } catch {
          currentVideos = [];
        }
      }
      const updated = [newVideo, ...currentVideos];
      localStorage.setItem('npba_videos', JSON.stringify(updated));
    }

    // Simulate upload delay
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        router.push('/admin/dashboard/videos');
      }, 1500);
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Film className="w-6 h-6 text-red-500" /> Upload New Video
        </h1>
        <p className="text-gray-400 text-sm mt-1">Add a new training video or lecture to the student portal.</p>
      </div>

      <div className="glass rounded-2xl p-6 relative overflow-hidden">
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-[#0a1628]/95 backdrop-blur-md z-10 flex flex-col items-center justify-center text-center p-6"
          >
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-emerald-400" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Video Uploaded Successfully!</h2>
            <p className="text-gray-400 text-sm">Redirecting you to the library...</p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-5">
              <div>
                <label className="text-gray-400 text-sm font-medium mb-2 block">Video Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Master the Backhand Clear"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-sm"
                />
              </div>

              <div>
                <label className="text-gray-400 text-sm font-medium mb-2 block">Description</label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain the drill, goals, and core technical pointers..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-sm resize-none"
                />
              </div>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm font-medium mb-2 block">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                  >
                    {VIDEO_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-navy">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 text-sm font-medium mb-2 block">Target Level</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                  >
                    <option value="beginner" className="bg-navy">Beginner</option>
                    <option value="intermediate" className="bg-navy">Intermediate</option>
                    <option value="advanced" className="bg-navy">Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm font-medium mb-2 block">Video URL / Link (YouTube or Vimeo)</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="url"
                    required
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm font-medium mb-2 block">Thumbnail URL</label>
                  <input
                    type="text"
                    value={thumbnailUrl}
                    onChange={(e) => setThumbnailUrl(e.target.value)}
                    placeholder="e.g. /thumbnails/smash.jpg"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="text-gray-400 text-sm font-medium mb-2 block">Duration (seconds)</label>
                  <input
                    type="number"
                    required
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g. 480"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* DND Upload Placeholder */}
          <div className="border border-dashed border-white/10 hover:border-red-500/30 rounded-2xl p-8 text-center bg-white/[0.02] cursor-pointer transition-all">
            <Upload className="w-10 h-10 text-gray-500 mx-auto mb-3" />
            <p className="text-white text-sm font-semibold mb-1">Drag and drop raw video files here</p>
            <p className="text-gray-500 text-xs">Supports MP4, MOV, WebM (up to 150MB). Auto-converts for adaptive streaming.</p>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
            <button
              type="button"
              onClick={() => router.push('/admin/dashboard/videos')}
              className="px-5 py-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 text-sm font-semibold transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20 disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" /> Add to Library
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
