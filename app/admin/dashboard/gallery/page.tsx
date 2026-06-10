'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/supabase/api';
import type { GalleryItem } from '@/lib/supabase/client';
import { ImagePlus, Trash2, X, UploadCloud, Loader2, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Form State
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Training');
  const [aspect, setAspect] = useState('aspect-square');
  const [color, setColor] = useState('from-red-900/40 to-red-800/20');

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const data = await api.getGalleryItems();
      setItems(data as GalleryItem[]);
    } catch (error) {
      console.error('Failed to fetch gallery', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    try {
      // 1. Upload to storage
      const imageUrl = await api.uploadGalleryImage(file);

      // 2. Add to db
      await api.addGalleryItem({
        title,
        category,
        image_url: imageUrl,
        aspect,
        color
      });

      // 3. Reset and refresh
      setFile(null);
      setTitle('');
      setIsModalOpen(false);
      fetchGallery();
    } catch (error) {
      console.error('Upload failed:', error);
      alert("Failed to upload image. Did you create the 'gallery' table and storage bucket?");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;
    try {
      await api.deleteGalleryItem(id);
      fetchGallery();
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Life at NPBA Gallery</h1>
          <p className="text-gray-400 text-sm mt-1">
            Upload and manage photos for the public landing page. (Only the newest 8 will be shown to save space).
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-all shadow-lg shadow-red-500/20"
        >
          <ImagePlus className="w-4 h-4" /> Add Photo
        </button>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-red-500 animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <ImagePlus className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <p className="text-gray-300 font-medium">No photos in the gallery yet.</p>
          <p className="text-gray-500 text-sm mt-2">Upload your first photo to see it on the landing page.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <div key={item.id} className="group relative bg-[#0a1628] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all shadow-lg">
              {idx < 8 ? (
                <div className="absolute top-2 left-2 z-10 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg border border-emerald-400/50">
                  Visible Publicly
                </div>
              ) : (
                <div className="absolute top-2 left-2 z-10 bg-gray-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg border border-gray-400/50">
                  Hidden (Rank {idx + 1})
                </div>
              )}
              
              <div className="aspect-square relative overflow-hidden bg-black/50">
                <img 
                  src={item.image_url} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => handleDelete(item.id)}
                  className="absolute top-2 right-2 p-1.5 bg-red-500/90 hover:bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4">
                <span className="text-[10px] text-red-500 font-bold uppercase tracking-wider">{item.category}</span>
                <h3 className="text-white font-medium truncate mt-1">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isUploading && setIsModalOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-md bg-[#0a1628] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                <h2 className="text-xl font-bold text-white">Upload Gallery Photo</h2>
                <button onClick={() => !isUploading && setIsModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleUpload} className="p-6 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Photo File</label>
                  <div className="relative border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-red-500/50 transition-colors bg-black/20 group">
                    <input type="file" accept="image/*" onChange={handleFileChange} required className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                    <UploadCloud className="w-8 h-8 text-gray-500 mx-auto mb-2 group-hover:text-red-400 transition-colors" />
                    <p className="text-sm text-gray-300 font-medium">{file ? file.name : 'Click or drag photo here'}</p>
                    <p className="text-xs text-gray-500 mt-1">JPEG, PNG up to 5MB</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Title / Caption</label>
                  <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. State Championship Finals" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-colors" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500/50 transition-colors">
                      <option value="Training">Training</option>
                      <option value="Tournaments">Tournaments</option>
                      <option value="Camps">Camps</option>
                      <option value="Courts">Courts</option>
                      <option value="Achievements">Achievements</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Aspect Ratio</label>
                    <select value={aspect} onChange={(e) => setAspect(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-red-500/50 transition-colors">
                      <option value="aspect-square">Square (1:1)</option>
                      <option value="aspect-[4/3]">Landscape (4:3)</option>
                      <option value="aspect-[3/4]">Portrait (3:4)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button type="submit" disabled={isUploading || !file} className="w-full py-3 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                    {isUploading ? <><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</> : 'Upload to Gallery'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
