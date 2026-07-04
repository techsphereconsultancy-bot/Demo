import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Leaf, ChefHat, Users, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface StatCounterProps {
  key?: React.Key;
  value: number;
  suffix: string;
  label: string;
}

function StatCounter({ value, suffix, label }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      if (start === end) return;

      const duration = 2000; // 2 seconds
      const incrementTime = Math.floor(duration / end);

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        }
      }, Math.max(incrementTime, 20));

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 text-center">
      <div className="text-3xl sm:text-4xl font-extrabold text-primary mb-1">
        {count}
        {suffix}
      </div>
      <div className="text-xs sm:text-sm text-text-dark/70 font-medium">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-bg-warm relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Visual Bento Layout */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl overflow-hidden shadow-md aspect-[3/4]"
              >
                <img
                  referrerPolicy="no-referrer"
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=400"
                  alt="Restaurant cozy warm indoor"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-primary text-bg-warm p-6 rounded-3xl shadow-lg flex flex-col justify-between"
              >
                <Sparkles className="w-8 h-8 text-accent mb-4" />
                <div>
                  <p className="text-2xl font-bold font-display-serif">100%</p>
                  <p className="text-xs text-white/80">Organic & Locally Harvested</p>
                </div>
              </motion.div>
            </div>
            <div className="space-y-4 pt-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-secondary text-text-dark p-6 rounded-3xl shadow-lg flex flex-col justify-between"
              >
                <ChefHat className="w-8 h-8 text-primary mb-4" />
                <div>
                  <p className="text-2xl font-bold font-display-serif text-text-dark">Fine Craft</p>
                  <p className="text-xs text-text-dark/80">18+ Years French & Italian Mastery</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="rounded-3xl overflow-hidden shadow-md aspect-[3/4]"
              >
                <img
                  referrerPolicy="no-referrer"
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400"
                  alt="Chefs prepping cooking"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Storytelling & Values */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full"
              >
                Our Story
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark"
              >
                Crafting Culinary Warmth Since <span className="text-primary italic">2012</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-text-dark/80 text-base sm:text-lg leading-relaxed font-sans"
              >
                {RESTAURANT_INFO.story}
              </motion.p>
            </div>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-base text-text-dark">Fresh Ingredients</h4>
                <p className="text-xs text-text-dark/70">Sourced directly from certified California organic farms daily.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <ChefHat className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-bold text-base text-text-dark">Experienced Chefs</h4>
                <p className="text-xs text-text-dark/70">Led by world-class veterans trained in European techniques.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-bold text-base text-text-dark">Family Atmosphere</h4>
                <p className="text-xs text-text-dark/70">Designed for cozy gatherings, laughter, and high comfort.</p>
              </motion.div>
            </div>

            {/* Animated Counters / Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-primary/10">
              {RESTAURANT_INFO.stats.map((stat, idx) => (
                <StatCounter
                  key={idx}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
