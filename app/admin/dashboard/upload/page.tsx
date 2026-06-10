'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Upload, Film, Link as LinkIcon, CheckCircle, Play } from 'lucide-react';
import { VIDEO_CATEGORIES } from '@/lib/constants';
import { api } from '@/lib/supabase/api';

const extractYouTubeID = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export default function UploadVideoPage() {
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>(VIDEO_CATEGORIES[0]);
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoId, setVideoId] = useState<string | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [duration, setDuration] = useState('');
  
  // Validation error
  const [urlError, setUrlError] = useState('');

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setVideoUrl(url);
    setUrlError('');
    
    if (!url) {
      setVideoId(null);
      return;
    }

    const extractedId = extractYouTubeID(url);
    if (extractedId) {
      setVideoId(extractedId);
      // Auto-populate title if empty to prompt user
      if (!title) {
        setTitle(`YouTube Video - ${extractedId}`);
      }
    } else {
      setVideoId(null);
      setUrlError('Invalid YouTube URL. Please use a valid youtube.com or youtu.be link.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!videoId || !videoUrl) {
      alert("Please provide a valid YouTube URL.");
      return;
    }

    setLoading(true);

    const finalThumbnail = thumbnailUrl || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    
    // Simulate processing delay
    await new Promise(r => setTimeout(r, 800));

    try {
      await api.addVideo({
        title,
        description,
        category,
        thumbnail_url: finalThumbnail,
        video_provider: 'youtube',
        video_id: videoId,
        video_url: videoUrl,
        duration: parseInt(duration) || 600,
        level,
      });
    } catch (err) {
      console.error("Failed to add video:", err);
      alert("Failed to save video to database.");
      setLoading(false);
      return;
    }

    setLoading(false);
    setSuccess(true);
    setTimeout(() => {
      router.push('/admin/dashboard/videos');
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Film className="w-6 h-6 text-red-500" /> Add New Video
        </h1>
        <p className="text-gray-400 text-sm mt-1">Embed a YouTube Unlisted video into the student portal.</p>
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
            <h2 className="text-xl font-bold text-white mb-2">Video Added Successfully!</h2>
            <p className="text-gray-400 text-sm">Redirecting you to the library...</p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            
            {/* URL Input Area First */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-4">
              <div>
                <label className="text-white text-sm font-bold flex items-center gap-2 mb-2">
                  <Play className="w-4 h-4 text-red-500" /> YouTube Video URL
                </label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="url"
                    required
                    value={videoUrl}
                    onChange={handleUrlChange}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#060e1a] border ${urlError ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-red-500/50'} text-white placeholder-gray-500 focus:outline-none transition-all text-sm`}
                  />
                </div>
                {urlError && <p className="text-red-400 text-xs mt-2">{urlError}</p>}
                <p className="text-gray-500 text-xs mt-2">Paste a public or unlisted YouTube video link.</p>
              </div>

              {/* YouTube Preview */}
              {videoId && (
                <div className="rounded-xl overflow-hidden border border-white/10 aspect-video bg-black relative">
                  <iframe 
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&showinfo=0`} 
                    className="w-full h-full absolute inset-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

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
                      className="w-full px-4 py-3 rounded-xl bg-[#060e1a] border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                    >
                      {VIDEO_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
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
                      className="w-full px-4 py-3 rounded-xl bg-[#060e1a] border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 text-sm font-medium mb-2 block">Thumbnail URL</label>
                    <input
                      type="text"
                      value={thumbnailUrl}
                      onChange={(e) => setThumbnailUrl(e.target.value)}
                      placeholder={videoId ? "Auto-fetches from YouTube" : "Optional override"}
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
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
            <button
              type="button"
              onClick={() => router.push('/admin/dashboard/videos')}
              className="px-5 py-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 text-sm font-semibold transition-all disabled:opacity-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !videoId}
              className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20 disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" /> Save Video
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
