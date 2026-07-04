import React from 'react';
import { motion } from 'motion/react';
import { CalendarRange, Utensils, Award, Compass, Heart } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#FFF8F0] pt-24 pb-16 overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      {/* Decorative Warm Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left text column */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 bg-primary/5 border border-primary/20 px-4 py-1.5 rounded-full text-primary font-semibold text-xs tracking-wider uppercase"
          >
            <Award className="w-4 h-4 text-accent animate-spin-slow" />
            Voted Top Culinary Experience of 2026
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-dark leading-tight"
            >
              Delicious Food, <br />
              <span className="text-primary italic font-medium">Memorable</span>{' '}
              <span className="text-secondary">Moments</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-text-dark/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans"
            >
              Step into a sanctuary of authentic culinary craftsmanship, where hand-built stone ovens meet the freshest organic ingredients to write stories of pure warmth.
            </motion.p>
          </div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <motion.button
              id="hero-view-menu-btn"
              whileHover={{ scale: 1.04, y: -2, boxShadow: '0 10px 25px -5px rgba(192, 57, 43, 0.3)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              onClick={() => onScrollToSection('menu')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-bg-warm px-8 py-4 rounded-full font-bold shadow-lg cursor-pointer text-base"
            >
              <Utensils className="w-5 h-5" />
              Explore Menu
            </motion.button>
            <motion.button
              id="hero-reserve-btn"
              whileHover={{ scale: 1.04, y: -2, backgroundColor: '#FFF2E3', borderColor: 'rgba(192, 57, 43, 0.5)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              onClick={() => onScrollToSection('reservation')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-bg-warm text-primary border-2 border-primary/20 px-8 py-4 rounded-full font-bold shadow-sm cursor-pointer text-base"
            >
              <CalendarRange className="w-5 h-5 text-secondary" />
              Reserve a Table
            </motion.button>
          </motion.div>

          {/* Feature Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 pt-4 border-t border-primary/10 max-w-md mx-auto lg:mx-0"
          >
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="font-bold text-lg text-primary">100%</span>
              <span className="text-xs text-text-dark/70 font-medium">Fresh Ingredients</span>
            </div>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="font-bold text-lg text-secondary">Stone</span>
              <span className="text-xs text-text-dark/70 font-medium">Oven Baked</span>
            </div>
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="font-bold text-lg text-accent">Gourmet</span>
              <span className="text-xs text-text-dark/70 font-medium">Chef Curated</span>
            </div>
          </motion.div>
        </div>

        {/* Right image/video column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex justify-center"
        >
          {/* Framed Image Container */}
          <div className="relative w-full max-w-[450px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 bg-stone-100 group">
            <img
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800"
              alt="Beautiful Gourmet Dish Spread"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Dark overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* floating badge on image */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Compass className="w-6 h-6 text-primary animate-pulse" />
              </div>
              <div>
                <p className="text-xs text-text-dark/70 font-medium uppercase tracking-wider">Today's Special</p>
                <p className="font-display-serif font-bold text-sm text-text-dark">Saffron Wild Mushroom Risotto</p>
              </div>
            </div>
          </div>

          {/* Background decorative circles */}
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-secondary/10 border border-secondary/20 -z-10 animate-bounce-slow" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-primary/5 border border-primary/15 -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
