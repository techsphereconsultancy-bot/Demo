import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';
import { Review } from '../types';
import { Star, MessageSquarePlus, PenTool, CheckCircle, User } from 'lucide-react';

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showForm, setShowForm] = useState(false);
  
  // Form fields
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newReview: Review = {
      id: `local-rev-${Date.now()}`,
      name,
      location: location || 'California',
      rating,
      comment,
      // Default fallback avatar of a stylized reviewer
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    setReviewsList([newReview, ...reviewsList]);
    setSuccess(true);
    
    // Reset form
    setName('');
    setLocation('');
    setRating(5);
    setComment('');

    setTimeout(() => {
      setSuccess(false);
      setShowForm(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-24 bg-bg-warm relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-3 py-1 rounded-full">
              Guest Experiences
            </span>
            <h2 className="font-display-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-dark">
              What Our <span className="text-primary italic">Diners Say</span>
            </h2>
            <p className="text-text-dark/70 text-sm sm:text-base font-sans">
              Real reviews from real guests. We hold ourselves to elite-level standards, crafting experiences that warrant complete satisfaction.
            </p>
          </div>

          <button
            id="toggle-review-form-btn"
            onClick={() => setShowForm(!showForm)}
            className="flex-shrink-0 flex items-center justify-center gap-2 bg-primary hover:bg-primary/95 text-bg-warm px-6 py-3 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            {showForm ? 'Cancel Review' : 'Write a Review'}
          </button>
        </div>

        {/* Slide-down Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-16 overflow-hidden max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-primary/10 shadow-lg"
            >
              {success ? (
                <div className="text-center py-8 space-y-3">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto animate-bounce" />
                  <h3 className="font-display-serif text-2xl font-bold text-text-dark">Review Submitted!</h3>
                  <p className="text-sm text-text-dark/70">Thank you so much for your feedback. Your review is now live on our board!</p>
                </div>
              ) : (
                <form id="add-review-form" onSubmit={handleSubmitReview} className="space-y-5">
                  <div className="flex items-center gap-2 mb-2">
                    <PenTool className="w-5 h-5 text-primary" />
                    <h3 className="font-display-serif text-lg sm:text-xl font-bold text-text-dark">
                      Share Your Experience
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-text-dark/80 uppercase">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Liam Parker"
                        className="w-full bg-bg-warm border border-primary/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-text-dark/80 uppercase">Your Location</label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. San Francisco, CA"
                        className="w-full bg-bg-warm border border-primary/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25"
                      />
                    </div>
                  </div>

                  {/* Star Rating select */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-text-dark/80 uppercase block">Rating Score</label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-7 h-7 cursor-pointer transition-colors ${
                              star <= rating ? 'text-accent fill-accent animate-pulse' : 'text-stone-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-text-dark/80 uppercase">Your Review Comments *</label>
                    <textarea
                      required
                      rows={4}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Tell us about the delicious food, the stone-oven crust, or the cozy ambiance..."
                      className="w-full bg-bg-warm border border-primary/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/25 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/95 text-bg-warm font-bold py-3.5 rounded-xl shadow-md transition-colors text-sm cursor-pointer"
                  >
                    Post Review Instantly
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviewsList.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-primary/5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full space-y-6"
            >
              {/* Reviewer Details */}
              <div className="space-y-4">
                {/* 5 stars representation */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className={`w-4 h-4 ${
                        sIdx < review.rating ? 'text-accent fill-accent' : 'text-stone-200'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-sm text-text-dark/90 leading-relaxed font-sans italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Bio details */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-primary/5">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-primary/10 flex-shrink-0 flex items-center justify-center">
                  {review.image.includes('local-') || !review.image ? (
                    <User className="w-5 h-5 text-primary" />
                  ) : (
                    <img
                      referrerPolicy="no-referrer"
                      src={review.image}
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div>
                  <h4 className="font-display-serif font-bold text-sm text-text-dark">
                    {review.name}
                  </h4>
                  <p className="text-[10px] font-semibold text-text-dark/60 uppercase tracking-wider">
                    {review.location} &bull; {review.date}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
