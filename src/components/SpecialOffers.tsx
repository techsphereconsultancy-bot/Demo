import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPECIAL_OFFERS } from '../data';
import { Gift, Calendar, Ticket, Check, Copy } from 'lucide-react';

export default function SpecialOffers() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <section id="offers" className="py-24 bg-bg-warm relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full animate-pulse"
          >
            Seasonal Treats
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark"
          >
            Special <span className="text-primary italic">Hearth Offers</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-text-dark/70 text-sm sm:text-base font-sans"
          >
            Take advantage of our exclusive, limited-time dine-in, buffet, and corporate combo privileges. Present coupon codes upon ordering!
          </motion.p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SPECIAL_OFFERS.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 40px -15px rgba(192, 57, 43, 0.05)" }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-primary/5 transition-all duration-300 flex flex-col justify-between group relative"
            >
              {/* Badge */}
              <div className="absolute top-4 left-4 z-10 bg-primary text-bg-warm font-bold text-[9px] tracking-widest uppercase px-3.5 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                <Gift className="w-3.5 h-3.5 text-accent" />
                {offer.badge}
              </div>

              {/* Offer Image Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <img
                  referrerPolicy="no-referrer"
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Offer Context Details */}
              <div className="p-6 sm:p-8 space-y-6 flex-grow flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="font-display-serif font-bold text-lg sm:text-xl text-text-dark leading-snug group-hover:text-primary transition-colors duration-300">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-text-dark/80 font-sans leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                {/* Offer codes and validity footer */}
                <div className="pt-4 border-t border-primary/5 space-y-4">
                  {/* Validity Info */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-text-dark/70">
                    <Calendar className="w-4 h-4 text-secondary" />
                    <span>Validity: {offer.validity}</span>
                  </div>

                  {/* Coupon Code Copier */}
                  {offer.code && (
                    <div className="flex items-center justify-between bg-primary/5 border border-primary/15 rounded-xl p-3">
                      <div className="flex items-center gap-2">
                        <Ticket className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-[9px] uppercase tracking-wider font-bold text-text-dark/40">Coupon Code</p>
                          <p className="font-mono text-sm font-bold text-primary tracking-wider">{offer.code}</p>
                        </div>
                      </div>

                      <button
                        id={`copy-code-${offer.id}`}
                        onClick={() => handleCopyCode(offer.id, offer.code!)}
                        className={`p-2.5 rounded-lg border transition-all duration-300 flex items-center justify-center cursor-pointer ${
                          copiedId === offer.id
                            ? 'bg-green-500 text-white border-green-500'
                            : 'bg-white text-primary border-primary/10 hover:border-primary/30 hover:bg-primary/5'
                        }`}
                        title="Copy Code"
                      >
                        {copiedId === offer.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
