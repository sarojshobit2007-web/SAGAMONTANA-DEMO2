import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { reviews } from '../data/mockData';

export default function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => setCurrent(i => (i + 1) % reviews.length), []);
  const prev = useCallback(() => setCurrent(i => (i - 1 + reviews.length) % reviews.length), []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, next]);

  const handleManualNav = (fn: () => void) => {
    setIsAutoPlaying(false);
    fn();
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section id="reviews" className="section-padding bg-luxury-cream overflow-hidden">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">Guest Stories</span>
            <div className="h-px w-12 bg-luxury-gold"></div>
          </div>
          <h2 className="section-title mb-4">
            What Our Guests <span className="text-luxury-red italic">Say</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-luxury-gold text-luxury-gold" />
            ))}
          </div>
          <p className="text-gray-500 text-sm">5.0 Average Rating · 500+ Reviews</p>
        </motion.div>

        {/* Featured Review Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="bg-white shadow-card p-8 sm:p-12 relative"
            >
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-luxury-gold/20 absolute top-6 right-8" />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(reviews[current].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="font-display text-xl sm:text-2xl text-luxury-charcoal leading-relaxed italic mb-8">
                "{reviews[current].review}"
              </blockquote>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-luxury-gold/50 to-transparent mb-6 w-1/3"></div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-luxury-gold/30 flex-shrink-0">
                  <img
                    src={reviews[current].avatar}
                    alt={reviews[current].name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="font-semibold text-luxury-charcoal">{reviews[current].name}</p>
                  <p className="text-gray-400 text-sm">{reviews[current].location}</p>
                  <p className="text-luxury-gold text-xs font-medium mt-1">
                    Stayed at {reviews[current].villaStayed} · {reviews[current].date}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              id="review-prev"
              onClick={() => handleManualNav(prev)}
              className="w-10 h-10 border border-gray-300 hover:border-luxury-red hover:bg-luxury-red hover:text-white text-gray-600 flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { handleManualNav(() => setCurrent(i)); }}
                  className={`transition-all duration-300 ${
                    i === current ? 'w-8 h-2 bg-luxury-red' : 'w-2 h-2 bg-gray-300 hover:bg-luxury-red/50'
                  }`}
                />
              ))}
            </div>

            <button
              id="review-next"
              onClick={() => handleManualNav(next)}
              className="w-10 h-10 border border-gray-300 hover:border-luxury-red hover:bg-luxury-red hover:text-white text-gray-600 flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mini Review Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12"
        >
          {reviews.slice(0, 3).map((review) => (
            <div key={review.id} className="bg-white p-6 shadow-sm hover:shadow-card transition-shadow duration-300">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">"{review.review}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-8 h-8 rounded-full object-cover border border-luxury-gold/30"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-xs text-luxury-charcoal">{review.name}</p>
                  <p className="text-gray-400 text-xs">{review.villaStayed}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
