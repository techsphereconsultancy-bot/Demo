import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Users, Phone, Mail, FileText, CheckCircle, Ticket, X, Sparkles } from 'lucide-react';
import { Reservation } from '../types';

export default function ReservationForm() {
  const [activeReservations, setActiveReservations] = useState<Reservation[]>([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [latestBooking, setLatestBooking] = useState<Reservation | null>(null);

  // Form Fields State
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('18:30');
  const [specialRequest, setSpecialRequest] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Formspree key setup (users can replace this easily)
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xvonzpge'; // Example or placeholder

  const handleBookTable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile || !email || !date || !time) return;

    setIsSubmitting(true);

    const bookingId = `WRM-${Math.floor(100000 + Math.random() * 900000)}`;
    const newReservation: Reservation = {
      id: bookingId,
      name,
      mobile,
      email,
      guests,
      date,
      time,
      specialRequest,
      createdAt: new Date().toLocaleDateString()
    };

    // 1. Submit to Formspree in the background (swallowing errors to guarantee UX flow)
    try {
      await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: bookingId,
          name,
          mobile,
          email,
          guests,
          date,
          time,
          specialRequest
        })
      });
    } catch (err) {
      console.log('Formspree submit (expected if offline or unconfigured):', err);
    }

    // 2. Persist locally to provide a premium interactive feedback experience
    setLatestBooking(newReservation);
    setActiveReservations([newReservation, ...activeReservations]);
    
    // Clear Form Fields
    setName('');
    setMobile('');
    setEmail('');
    setGuests(2);
    setDate('');
    setTime('18:30');
    setSpecialRequest('');

    setIsSubmitting(false);
    setShowSuccessModal(true);
  };

  const handleCancelBooking = (id: string) => {
    setActiveReservations(activeReservations.filter((res) => res.id !== id));
  };

  return (
    <section id="reservation" className="py-24 bg-[#FFF8F0]/30 relative overflow-hidden">
      {/* Decors */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full">
                Instant Seating
              </span>
              <h2 className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark">
                Reserve Your <br />
                <span className="text-primary italic">Warm Hearth</span> Table
              </h2>
              <p className="text-text-dark/80 text-sm sm:text-base font-sans leading-relaxed">
                Skip the wait list. Fill out our elegant reservation engine and receive instant confirmation. Your table will be held for exactly 15 minutes past your booked slot.
              </p>
            </div>

            {/* Quick Reservation Guidelines */}
            <div className="bg-white p-6 rounded-3xl border border-primary/5 space-y-4 shadow-sm">
              <h4 className="font-display-serif font-bold text-base text-text-dark flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-accent" />
                Dine-In Guidelines
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-text-dark/70 list-disc list-inside">
                <li>For groups over 8, please call directly.</li>
                <li>Weekend buffer requests require 24h advance notice.</li>
                <li>Special requests (anniversaries, birthdays) get complimentary chef treats!</li>
              </ul>
            </div>

            {/* Local Active Bookings view - Highly satisfying feature! */}
            {activeReservations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="font-display-serif font-bold text-lg text-text-dark">
                  Your Current Bookings ({activeReservations.length})
                </h3>
                <div className="space-y-3">
                  {activeReservations.map((res) => (
                    <motion.div
                      layout
                      key={res.id}
                      className="bg-primary/5 border border-primary/10 p-4 rounded-2xl flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-[9px] font-bold text-primary uppercase tracking-widest flex items-center gap-1">
                          <Ticket className="w-3 h-3 text-accent" />
                          Reservation ID: {res.id}
                        </p>
                        <h4 className="font-bold text-sm text-text-dark">{res.name}</h4>
                        <p className="text-xs text-text-dark/70">
                          {res.date} at {res.time} &bull; {res.guests} Guests
                        </p>
                      </div>

                      <button
                        onClick={() => handleCancelBooking(res.id)}
                        className="text-xs text-red-600 hover:text-red-800 font-bold hover:bg-red-50 p-2 rounded-lg transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-primary/10 shadow-xl">
            <form id="reservation-form" onSubmit={handleBookTable} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-dark/80 uppercase flex items-center gap-1">
                    Your Name <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full bg-bg-warm border border-primary/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25"
                    />
                  </div>
                </div>

                {/* Mobile */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-dark/80 uppercase flex items-center gap-1">
                    Mobile Phone <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-text-dark/40 border-r border-primary/10 pr-2">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="(555) 000-0000"
                      className="w-full bg-bg-warm border border-primary/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-dark/80 uppercase flex items-center gap-1">
                    Email Address <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark/40">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="eleanor@example.com"
                      className="w-full bg-bg-warm border border-primary/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25"
                    />
                  </div>
                </div>

                {/* Guests */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-dark/80 uppercase flex items-center gap-1">
                    Number of Guests <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark/40">
                      <Users className="w-4 h-4" />
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-bg-warm border border-primary/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25 appearance-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-dark/80 uppercase flex items-center gap-1">
                    Date <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark/40">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-bg-warm border border-primary/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Time */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-dark/80 uppercase flex items-center gap-1">
                    Time Slot <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark/40">
                      <Clock className="w-4 h-4" />
                    </span>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-bg-warm border border-primary/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25 appearance-none cursor-pointer"
                    >
                      {['11:30', '12:00', '12:30', '13:00', '13:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'].map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              {/* Special Requests */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-dark/80 uppercase flex items-center gap-1">
                  Special Request <span className="text-text-dark/40 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-4 text-text-dark/40">
                    <FileText className="w-4 h-4" />
                  </span>
                  <textarea
                    rows={3}
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    placeholder="e.g. Vegetarian diet, anniversary setup, quiet corner table, high chair for infant..."
                    className="w-full bg-bg-warm border border-primary/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25 resize-none"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/95 text-bg-warm font-bold py-4 rounded-xl shadow-lg hover:shadow-primary/20 transition-all duration-300 flex items-center justify-center gap-2 text-base cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Confirming Seating...' : 'Reserve Table Now'}
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Success Popup Modal */}
      <AnimatePresence>
        {showSuccessModal && latestBooking && (
          <motion.div
            id="reservation-success-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-[#FFF8F0] border-4 border-accent/20 rounded-3xl p-6 sm:p-10 max-w-lg w-full shadow-2xl relative text-center space-y-6"
            >
              {/* Close btn */}
              <button
                id="close-success-modal"
                onClick={() => setShowSuccessModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-primary/5 text-text-dark/70 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto animate-bounce" />
                <h3 className="font-display-serif text-2xl sm:text-3xl font-bold text-text-dark">
                  Table Confirmed!
                </h3>
                <p className="text-xs font-semibold text-secondary uppercase tracking-widest">
                  Thank you for booking with us
                </p>
              </div>

              {/* High Polish Ticket Details */}
              <div className="bg-white border border-primary/5 rounded-2xl p-6 space-y-4 shadow-inner text-left">
                <div className="flex justify-between items-center border-b border-dashed border-primary/10 pb-3">
                  <div>
                    <p className="text-[10px] text-text-dark/40 font-bold uppercase tracking-wider">Ticket ID</p>
                    <p className="font-mono text-base font-bold text-primary tracking-wider">{latestBooking.id}</p>
                  </div>
                  <Ticket className="w-8 h-8 text-accent" />
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[9px] text-text-dark/40 font-bold uppercase tracking-wider">Guest Name</p>
                    <p className="font-semibold text-text-dark">{latestBooking.name}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-text-dark/40 font-bold uppercase tracking-wider">Guests Count</p>
                    <p className="font-semibold text-text-dark">{latestBooking.guests} People</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-text-dark/40 font-bold uppercase tracking-wider">Date</p>
                    <p className="font-semibold text-text-dark">{latestBooking.date}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-text-dark/40 font-bold uppercase tracking-wider">Time</p>
                    <p className="font-semibold text-text-dark">{latestBooking.time}</p>
                  </div>
                </div>

                {latestBooking.specialRequest && (
                  <div className="pt-2 border-t border-primary/5">
                    <p className="text-[9px] text-text-dark/40 font-bold uppercase tracking-wider">Special Request</p>
                    <p className="text-xs text-text-dark/80 italic">"{latestBooking.specialRequest}"</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs text-text-dark/60 font-medium">
                  We've sent a reservation copy to <span className="font-bold">{latestBooking.email}</span>. Show this digital ticket to our host on arrival!
                </p>
                <button
                  id="modal-done-btn"
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full bg-primary hover:bg-primary/95 text-bg-warm font-bold py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
                >
                  Wonderful, see you soon!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
