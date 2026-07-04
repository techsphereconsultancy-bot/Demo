import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Eye, X, ChevronLeft, ChevronRight, Image } from 'lucide-react';

const GALLERY_TITLES: Record<string, { title: string; subtitle: string; categoryLabel: string }> = {
  'gal-1': { title: 'Margherita Pizza 🍕', subtitle: 'Wood-fired fresh from the stone oven', categoryLabel: 'Signature Dish' },
  'gal-2': { title: 'Elegance Hall ✨', subtitle: 'Charming interior bathed in evening light', categoryLabel: 'Bistro Interior' },
  'gal-3': { title: 'Garden Patio 🌿', subtitle: 'Framed by fresh greenery & bistro lights', categoryLabel: 'Al Fresco Seating' },
  'gal-4': { title: 'The Master Kitchen 👨‍🍳', subtitle: 'Chef Marco coordinating busy dinner service', categoryLabel: 'Behind Scenes' },
  'gal-5': { title: 'Happy Celebrations ❤️', subtitle: 'Gatherings, laughters, and beautiful memories', categoryLabel: 'Our Guests' },
  'gal-6': { title: 'Paneer Tikka Sizzler 🍢', subtitle: 'Charred to perfection with fresh mint sprigs', categoryLabel: 'Chef Specialties' }
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'food' | 'interior' | 'outdoor' | 'kitchen' | 'customers'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterCategories = [
    { name: 'All', id: 'All' },
    { name: 'Delicious Food', id: 'food' },
    { name: 'Charming Interior', id: 'interior' },
    { name: 'Outdoor Seating', id: 'outdoor' },
    { name: 'Behind Scenes', id: 'kitchen' },
    { name: 'Happy Diners', id: 'customers' }
  ];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handleOpenLightbox = (item: GalleryItem) => {
    const globalIndex = GALLERY_ITEMS.findIndex((el) => el.id === item.id);
    if (globalIndex !== -1) {
      setLightboxIndex(globalIndex);
    }
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#FFF8F0]/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full"
          >
            Hearth Lens
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark"
          >
            Memories in <span className="text-primary italic">Every Corner</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-text-dark/70 text-sm sm:text-base font-sans"
          >
            A visual tour of our culinary plates, rustic stone-oven environments, welcoming open patio, hardworking kitchen crew, and happy gatherings.
          </motion.p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-primary text-bg-warm border-primary shadow-sm'
                  : 'bg-white text-text-dark/80 hover:text-primary hover:bg-primary/5 border-primary/5 hover:border-primary/20'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
             {filteredItems.map((item) => {
               const meta = GALLERY_TITLES[item.id] || {
                 title: 'Warm Hearth Craft',
                 subtitle: item.caption,
                 categoryLabel: 'Special Memory'
               };
               return (
                 <motion.div
                   layout
                   key={item.id}
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.9 }}
                   transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                   className="group relative aspect-square rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-primary/5 cursor-pointer bg-stone-100"
                   onClick={() => handleOpenLightbox(item)}
                 >
                   {/* Image with zoom effect */}
                   <img
                     referrerPolicy="no-referrer"
                     src={item.url}
                     alt={item.caption}
                     className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                   />

                   {/* Overlaid Hover details */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-all duration-500 ease-[0.16,1,0.3,1] flex flex-col justify-between p-6">
                     <div className="flex justify-between items-start transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]">
                       <span className="bg-primary/90 text-bg-warm font-bold text-[9px] tracking-widest uppercase px-3 py-1 rounded-full shadow-md">
                         {meta.categoryLabel}
                       </span>
                       <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                         <Eye className="w-4 h-4" />
                       </div>
                     </div>

                     <div className="space-y-1 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] delay-[40ms]">
                       <h4 className="text-white text-lg font-serif italic font-bold tracking-wide leading-tight">
                         {meta.title}
                       </h4>
                       <p className="text-white/80 text-xs font-sans leading-relaxed">
                         {meta.subtitle}
                       </p>
                     </div>
                   </div>
                 </motion.div>
               );
             })}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              id="gallery-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
              onClick={handleCloseLightbox}
            >
              {/* Top Controls */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10">
                <div className="flex items-center gap-2 bg-black/35 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold">
                  <Image className="w-4 h-4 text-accent" />
                  <span>{lightboxIndex + 1} / {GALLERY_ITEMS.length}</span>
                </div>
                <button
                  id="lightbox-close"
                  onClick={handleCloseLightbox}
                  className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Central Frame */}
              <div className="relative max-w-5xl w-full flex items-center justify-center">
                {/* Prev Button */}
                <button
                  id="lightbox-prev"
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-all cursor-pointer border border-white/10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Main image */}
                <motion.div
                  key={lightboxIndex}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[70vh] flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    referrerPolicy="no-referrer"
                    src={GALLERY_ITEMS[lightboxIndex].url}
                    alt={GALLERY_ITEMS[lightboxIndex].caption}
                    className="max-h-[70vh] object-contain w-auto rounded-xl"
                  />
                </motion.div>

                {/* Next Button */}
                <button
                  id="lightbox-next"
                  onClick={handleNext}
                  className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-all cursor-pointer border border-white/10"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom Caption bar */}
              <div
                className="mt-6 text-center max-w-2xl bg-black/25 backdrop-blur-md p-4 rounded-xl border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-white text-sm sm:text-base font-semibold">
                  {GALLERY_ITEMS[lightboxIndex].caption}
                </p>
                <p className="text-xs text-accent uppercase font-bold tracking-widest mt-1">
                  Category: {GALLERY_ITEMS[lightboxIndex].category}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
