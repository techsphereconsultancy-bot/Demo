import React from 'react';
import { motion } from 'motion/react';
import { CHEFS } from '../data';
import { ChefHat, Award, Star } from 'lucide-react';

export default function Chefs() {
  return (
    <section id="chefs" className="py-24 bg-[#FFF8F0]/50 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full"
          >
            Culinary Artisans
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark"
          >
            Meet Our <span className="text-primary italic">Master Chefs</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-text-dark/70 text-sm sm:text-base font-sans"
          >
            The visionaries behind our stoves. Each plate is a narrative designed with precision, deep experience, and respect for ingredients.
          </motion.p>
        </div>

        {/* Chefs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CHEFS.map((chef, idx) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 40px -15px rgba(192, 57, 43, 0.05)" }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-primary/5 transition-all duration-300 flex flex-col h-full group"
            >
              {/* Image Frame with Overlay */}
              <div className="relative aspect-square overflow-hidden bg-stone-100">
                <img
                  referrerPolicy="no-referrer"
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-md text-bg-warm text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                  <ChefHat className="w-3.5 h-3.5 text-accent" />
                  {chef.role.split(' ')[0]}
                </div>
              </div>

              {/* Text Context */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display-serif font-bold text-xl sm:text-2xl text-text-dark">
                    {chef.name}
                  </h3>
                  <p className="text-xs font-semibold tracking-wider uppercase text-secondary">
                    {chef.role}
                  </p>
                  <p className="text-sm text-text-dark/80 font-sans leading-relaxed">
                    {chef.bio}
                  </p>
                </div>

                {/* Specialties */}
                <div className="pt-4 border-t border-primary/5 space-y-2">
                  <p className="text-xs font-bold text-text-dark/60 uppercase tracking-widest flex items-center gap-1">
                    <Star className="w-3 h-3 text-accent fill-accent" />
                    Signature Specialties:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {chef.specialties.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="bg-primary/5 text-primary text-[11px] font-semibold px-2.5 py-1 rounded-full border border-primary/10"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
