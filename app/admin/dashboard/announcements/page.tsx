'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Announcement } from '@/lib/supabase/client';
import { Bell, Plus, Trash2, Megaphone, CheckCircle, X, Sparkles } from 'lucide-react';
import { api } from '@/lib/supabase/api';

const announcementColors: Record<string, string> = {
  holiday: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  tournament: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  training: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  schedule: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
};

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState<'holiday' | 'tournament' | 'training' | 'schedule'>('training');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchAnn = async () => {
      setIsLoading(true);
      try {
        const data = await api.getAnnouncements();
        setAnnouncements(data);
      } catch (err) {
        console.error("Failed to load announcements", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAnn();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const newAnn = await api.addAnnouncement({
        title,
        content,
        type,
        is_active: true,
      });
      setAnnouncements([newAnn, ...announcements]);
      setTitle('');
      setContent('');
      setShowAddForm(false);
    } catch (err) {
      console.error("Failed to add announcement", err);
      alert("Failed to add announcement.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this broadcast?")) return;
    try {
      await api.deleteAnnouncement(id);
      setAnnouncements(announcements.filter((ann) => ann.id !== id));
    } catch (err) {
      console.error("Failed to delete announcement", err);
      alert("Failed to delete announcement.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Bell className="w-6 h-6 text-amber-500" /> Announcements
          </h1>
          <p className="text-gray-400 text-sm mt-1">Manage global messages seen by all students on their dashboards.</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20"
        >
          <Plus className="w-4 h-4" /> Create Broadcast
        </button>
      </div>

      {/* Broadcast Form Popup */}
      <AnimatePresence>
        {showAddForm && (
          <>
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#0a1628] border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative z-50"
              >
                <div className="p-5 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-white font-bold flex items-center gap-2">
                    <Megaphone className="w-5 h-5 text-red-500" /> New Broadcast
                  </h3>
                  <button onClick={() => setShowAddForm(false)} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-500 hover:text-white transition-all">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleAdd} className="p-5 space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm font-medium mb-2 block">Announcement Title</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Schedule Update for Morning Batch"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-gray-400 text-sm font-medium mb-2 block">Message Details</label>
                    <textarea
                      rows={4}
                      required
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Type the message detail here..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-sm resize-none"
                    />
                  </div>

                  <div>
                    <label className="text-gray-400 text-sm font-medium mb-2 block">Category Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as any)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                    >
                      <option value="training" className="bg-navy">Training</option>
                      <option value="holiday" className="bg-navy">Holiday</option>
                      <option value="tournament" className="bg-navy">Tournament</option>
                      <option value="schedule" className="bg-navy">Schedule Change</option>
                    </select>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 text-sm font-semibold transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-5 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-sm font-semibold rounded-xl transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Broadcast'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
            <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setShowAddForm(false)} />
          </>
        )}
      </AnimatePresence>

      {/* Broadcasts List */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {announcements.map((ann, i) => (
              <motion.div
                key={ann.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border capitalize ${announcementColors[ann.type]}`}>
                      {ann.type}
                    </span>
                    <span className="text-gray-500 text-xs">{new Date(ann.created_at).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-white font-bold text-base leading-snug mb-2">{ann.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{ann.content}</p>
                </div>
                <div className="flex justify-end pt-4 mt-4 border-t border-white/5">
                  <button
                    onClick={() => handleDelete(ann.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-400 py-1 px-2.5 rounded-lg hover:bg-red-500/10 transition-all font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove Broadcast
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {announcements.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500">No announcements broadcasted yet.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
