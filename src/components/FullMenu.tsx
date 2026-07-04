import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import { Sparkles, Soup, Utensils, Pizza, Flame, Cake, Wine, ListFilter, HelpCircle } from 'lucide-react';

export default function FullMenu() {
  const categories = [
    { name: 'All', icon: '🍽️', label: 'All' },
    { name: 'Pizza', icon: '🍕', label: 'Pizza' },
    { name: 'Burgers', icon: '🍔', label: 'Burgers' },
    { name: 'Pasta', icon: '🍝', label: 'Pasta' },
    { name: 'Salads', icon: '🥗', label: 'Salads' },
    { name: 'Drinks', icon: '🥤', label: 'Drinks' },
    { name: 'Desserts', icon: '🍰', label: 'Desserts' }
  ];

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#FFF8F0]/30 relative overflow-hidden">
      {/* Background glow highlights */}
      <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full"
          >
            Symphony of Flavors
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark"
          >
            Explore Our <span className="text-primary italic">Full Menu</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-text-dark/70 text-sm sm:text-base font-sans"
          >
            Browse through our masterfully organized selection of starters, mains, wood-fired crusts, artisan pastas, organic burgers, and decadent sweets.
          </motion.p>
        </div>

        {/* Categories Nav Container - Swipable on mobile, beautiful buttons on desktop */}
        <div className="mb-12 flex justify-center">
          <div className="w-full flex items-center justify-start lg:justify-center overflow-x-auto pb-4 gap-2 scrollbar-none snap-x snap-mandatory">
            {categories.map((cat) => (
              <motion.button
                key={cat.name}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                onClick={() => setActiveCategory(cat.name)}
                className={`snap-center flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer border ${
                  activeCategory === cat.name
                    ? 'bg-primary text-bg-warm border-primary shadow-md shadow-primary/25'
                    : 'bg-white text-text-dark/85 hover:text-primary hover:bg-primary/5 border-primary/5 hover:border-primary/20'
                }`}
              >
                <span className="text-base leading-none">{cat.icon}</span>
                <span>{cat.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Menu Grid with Smooth entrance animations */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ 
                  layout: { type: 'spring', stiffness: 280, damping: 30 },
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1]
                }}
                whileHover={{ y: -4, scale: 1.01, boxShadow: '0 12px 30px -10px rgba(0,0,0,0.06)' }}
                className="bg-white p-5 rounded-2xl shadow-sm border border-primary/5 transition-all flex gap-4 sm:gap-6 items-start group"
              >
                {/* Food Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0 bg-stone-100 relative">
                  <img
                    referrerPolicy="no-referrer"
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.isSignature && (
                    <div className="absolute bottom-1 right-1 bg-accent text-text-dark font-extrabold text-[8px] tracking-wider px-1.5 py-0.5 rounded-full uppercase shadow-sm">
                      Best
                    </div>
                  )}
                </div>

                {/* Content details */}
                <div className="flex-grow space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-display-serif font-bold text-base sm:text-lg text-text-dark group-hover:text-primary transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-primary font-extrabold text-base whitespace-nowrap">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {item.tags?.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full ${
                          tag === 'Spicy'
                            ? 'bg-red-50 text-red-600'
                            : tag === 'Vegetarian'
                            ? 'bg-green-50 text-green-600'
                            : 'bg-primary/5 text-primary'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-text-dark/70 font-sans leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic dietary help tip */}
        <div className="mt-12 bg-white/50 border border-primary/5 p-4 rounded-xl flex items-center justify-center gap-3 text-center max-w-lg mx-auto">
          <HelpCircle className="w-5 h-5 text-secondary flex-shrink-0" />
          <p className="text-xs text-text-dark/80 font-medium">
            Have food allergies or specific dietary questions? Please let our hosts know during reservation or ask our servers.
          </p>
        </div>
      </div>
    </section>
  );
}
