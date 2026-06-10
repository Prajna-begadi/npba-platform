'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '@/components/ui/animations';
import { X, ZoomIn } from 'lucide-react';

const categories = ['All', 'Training', 'Tournaments', 'Camps', 'Courts', 'Achievements'];

const galleryItems = [
  { id: 1, category: 'Training', title: 'Coaching Session', aspect: 'aspect-[4/3]', color: 'from-red-900/40 to-red-800/20' },
  { id: 2, category: 'Tournaments', title: 'State Tournament', aspect: 'aspect-[3/4]', color: 'from-blue-900/40 to-blue-800/20' },
  { id: 3, category: 'Courts', title: 'KSHA Courts', aspect: 'aspect-square', color: 'from-emerald-900/40 to-emerald-800/20' },
  { id: 4, category: 'Training', title: 'Footwork Drill', aspect: 'aspect-[4/3]', color: 'from-amber-900/40 to-amber-800/20' },
  { id: 5, category: 'Camps', title: 'Summer Camp 2024', aspect: 'aspect-[3/4]', color: 'from-purple-900/40 to-purple-800/20' },
  { id: 6, category: 'Achievements', title: 'Award Ceremony', aspect: 'aspect-[4/3]', color: 'from-cyan-900/40 to-cyan-800/20' },
  { id: 7, category: 'Training', title: 'Smash Practice', aspect: 'aspect-square', color: 'from-red-900/40 to-orange-800/20' },
  { id: 8, category: 'Tournaments', title: 'District Championship', aspect: 'aspect-[4/3]', color: 'from-indigo-900/40 to-indigo-800/20' },
  { id: 9, category: 'Courts', title: 'Evening Session', aspect: 'aspect-[3/4]', color: 'from-teal-900/40 to-teal-800/20' },
  { id: 10, category: 'Camps', title: 'Kids Camp', aspect: 'aspect-[4/3]', color: 'from-pink-900/40 to-pink-800/20' },
  { id: 11, category: 'Achievements', title: 'Team Photo', aspect: 'aspect-square', color: 'from-yellow-900/40 to-yellow-800/20' },
  { id: 12, category: 'Training', title: 'Group Training', aspect: 'aspect-[4/3]', color: 'from-violet-900/40 to-violet-800/20' },
];
import { api } from '@/lib/supabase/api';
import type { GalleryItem } from '@/lib/supabase/client';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const items = await api.getGalleryItems();
        // Limit to 8 items publicly as requested
        setGalleryItems(items.slice(0, 8) as GalleryItem[]);
      } catch (error) {
        console.error("Failed to fetch gallery:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="relative section-padding bg-[#0a1628]">
      <div className="max-w-7xl mx-auto relative z-10">
        <AnimatedSection className="flex flex-col items-center justify-center text-center mb-20 w-full">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-6 text-center w-full">Gallery</p>
          <h2 className="heading-lg text-white mb-8 text-center w-full">Life at <span className="gradient-text">NPBA</span></h2>
          <p className="text-gray-300 text-lg text-center max-w-2xl mx-auto w-full">Glimpses of training, tournaments, achievements, and academy culture.</p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mt-10" />
        </AnimatedSection>

        <AnimatedSection className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              className={`px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/30'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}>{cat}</button>
          ))}
        </AnimatedSection>

        <div className="flex flex-wrap justify-center gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className="w-full sm:w-[calc(50%-2rem)] lg:w-[calc(33.333%-2rem)] xl:w-[calc(25%-2rem)] mb-8">
                <div onClick={() => setSelectedItem(item.id)}
                  className={`${item.aspect} rounded-2xl overflow-hidden relative group cursor-pointer bg-gradient-to-br ${item.color || 'from-gray-900 to-gray-800'} border border-white/5`}>
                  
                  {item.image_url ? (
                    <img 
                      src={item.image_url} 
                      alt={item.title} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center"><span className="text-4xl mb-2 block">🏸</span><p className="text-white/50 text-sm font-medium">{item.title}</p></div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"><ZoomIn className="w-5 h-5 text-white" /></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedItem !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4" onClick={() => setSelectedItem(null)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="max-w-3xl w-full relative" onClick={(e) => e.stopPropagation()}>
              <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#132040] to-[#0a1628] border border-white/10 flex items-center justify-center relative">
                {galleryItems.find(i => i.id === selectedItem)?.image_url ? (
                  <img 
                    src={galleryItems.find(i => i.id === selectedItem)?.image_url} 
                    alt="Gallery item"
                    className="absolute inset-0 w-full h-full object-contain bg-black/50"
                  />
                ) : (
                  <div className="text-center relative z-10">
                    <span className="text-6xl mb-4 block">🏸</span>
                  </div>
                )}
                
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-20">
                  <p className="text-white text-xl font-bold">{galleryItems.find(i => i.id === selectedItem)?.title}</p>
                  <p className="text-gray-400 text-sm mt-2">{galleryItems.find(i => i.id === selectedItem)?.category}</p>
                </div>
              </div>
              <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
