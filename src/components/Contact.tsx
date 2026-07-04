import React from 'react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, ExternalLink, MessageSquare } from 'lucide-react';

export default function Contact() {
  const googleMapQuery = `https://maps.google.com/maps?q=${encodeURIComponent(RESTAURANT_INFO.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="py-24 bg-bg-warm relative overflow-hidden">
      <div className="absolute top-10 left-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full"
          >
            Locate Hearth
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark"
          >
            Visit Our <span className="text-primary italic">Warm Sanctuary</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-text-dark/70 text-sm sm:text-base font-sans"
          >
            Have inquiries, large parties, or wish to say hello? Check our opening schedule or step directly into our dining floor.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Panel: Details and Opening hours */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            
            {/* Quick Contact Cards */}
            <div className="space-y-4">
              {/* Address */}
              <a
                id="contact-address-card"
                href={`https://maps.google.com/?q=${encodeURIComponent(RESTAURANT_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white p-5 rounded-2xl border border-primary/5 hover:border-primary/20 shadow-sm hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-105 transition-transform">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-dark uppercase tracking-wider">Address</h4>
                    <p className="text-sm text-text-dark/80 mt-1 leading-relaxed">
                      {RESTAURANT_INFO.address}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary mt-2 group-hover:underline">
                      Get Directions <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </a>

              {/* Phone */}
              <a
                id="contact-phone-card"
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="block bg-white p-5 rounded-2xl border border-primary/5 hover:border-primary/20 shadow-sm hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary flex-shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-dark uppercase tracking-wider">Phone Call</h4>
                    <p className="text-sm text-text-dark/80 mt-1">
                      {RESTAURANT_INFO.phone}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-secondary mt-2 group-hover:underline">
                      Call Hostess Now
                    </span>
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                id="contact-email-card"
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="block bg-white p-5 rounded-2xl border border-primary/5 hover:border-primary/20 shadow-sm hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-dark uppercase tracking-wider">Email Inquiry</h4>
                    <p className="text-sm text-text-dark/80 mt-1">
                      {RESTAURANT_INFO.email}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-accent-700 mt-2 group-hover:underline">
                      Email Reservations Desk
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Opening hours Card */}
            <div className="bg-primary text-bg-warm rounded-3xl p-6 sm:p-8 shadow-lg space-y-6">
              <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                <Clock className="w-5 h-5 text-accent" />
                <h3 className="font-display-serif font-bold text-lg sm:text-xl">
                  Opening Schedules
                </h3>
              </div>

              <div className="space-y-3">
                {RESTAURANT_INFO.openingHours.map((schedule, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center text-sm border-b border-white/5 pb-2 last:border-b-0"
                  >
                    <span className="font-medium text-white/90">{schedule.days}</span>
                    <span className="font-bold text-accent">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Panel: Google Map Frame */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-md border-4 border-white/85 bg-stone-100 min-h-[350px] relative">
            <iframe
              id="google-maps-iframe"
              title="Warm Hearth Restaurant Location Map"
              src={googleMapQuery}
              width="100%"
              height="100%"
              className="border-0 min-h-[400px] h-full rounded-2xl"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
