import React from 'react';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { Star, Flame, Award, ArrowRight } from 'lucide-react';

interface SignatureDishesProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function SignatureDishes({ onScrollToSection }: SignatureDishesProps) {
  // Filter for signatures (explicitly labeled signatures)
  const signatureItems = MENU_ITEMS.filter((item) => item.isSignature);

  return (
    <section id="signatures" className="py-24 bg-bg-warm relative overflow-hidden">
      {/* Decorative floral elements backgrounds */}
      <div className="absolute top-12 right-0 w-64 h-64 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full"
            >
              Hearth Classics
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark"
            >
              Our <span className="text-primary italic">Signature Masterpieces</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-text-dark/70 text-sm sm:text-base font-sans"
            >
              A selection of our most loved culinary creations, featuring harmonious flavor equations perfected over years of culinary service.
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onClick={() => onScrollToSection('menu')}
            className="flex items-center gap-2 text-primary hover:text-secondary font-bold text-sm tracking-wider uppercase transition-colors group cursor-pointer"
          >
            See Full Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </motion.button>
        </div>

        {/* Signature Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {signatureItems.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.01, boxShadow: "0 25px 50px -12px rgba(192, 57, 43, 0.08)" }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-primary/5 transition-all duration-300 flex flex-col h-full group relative"
            >
              {/* Premium Signature Label Badge */}
              <div className="absolute top-4 left-4 z-10 bg-accent text-text-dark font-bold text-[10px] tracking-widest uppercase px-3.5 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                <Award className="w-3.5 h-3.5 text-primary fill-primary animate-pulse" />
                Signature Dish
              </div>

              {/* Dish Image Frame */}
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  referrerPolicy="no-referrer"
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3.5 py-1 rounded-full font-bold text-primary shadow-md text-sm border border-primary/5">
                  ₹{dish.price.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Description */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {dish.tags?.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full ${
                          tag === 'Spicy'
                            ? 'bg-red-100 text-red-600'
                            : tag === 'Vegetarian'
                            ? 'bg-green-100 text-green-600'
                            : 'bg-primary/5 text-primary'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="text-[9px] text-text-dark/40 font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-accent/10 text-accent-700 flex items-center gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-accent text-accent" /> 5.0 Rating
                    </span>
                  </div>

                  <h3 className="font-display-serif font-bold text-lg sm:text-xl text-text-dark leading-snug group-hover:text-primary transition-colors duration-300">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-text-dark/80 font-sans leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <motion.button
                  id={`sig-dish-cta-${dish.id}`}
                  whileHover={{ scale: 1.02, backgroundColor: '#C0392B', color: '#FFF8F0' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => onScrollToSection('reservation')}
                  className="w-full bg-primary/5 text-primary font-bold text-sm py-3 px-4 rounded-xl cursor-pointer flex items-center justify-center gap-2 group/btn"
                >
                  Reserve Table to Dine
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
