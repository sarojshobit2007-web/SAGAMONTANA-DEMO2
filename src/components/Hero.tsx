import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Star } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollDown = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookNow = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExplore = () => {
    const villasSection = document.getElementById('villas');
    villasSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={heroRef} className="relative w-full overflow-hidden" style={{ height: '100vh', minHeight: '600px' }}>
      {/* Parallax Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/hero-bedroom.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          transform: `translateY(${offsetY * 0.2}px)`,
          top: `-${offsetY * 0.2}px`,
          bottom: 0,
          left: 0,
          right: 0,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-overlay"></div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-8 w-px h-32 bg-gradient-to-b from-transparent via-luxury-gold to-transparent opacity-60"></div>
        <div className="absolute top-20 right-8 w-px h-32 bg-gradient-to-b from-transparent via-luxury-gold to-transparent opacity-60"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6">
        {/* Pre-heading badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-luxury-gold"></div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
            ))}
          </div>
          <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">
            Ultra Premium Villas
          </span>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
            ))}
          </div>
          <div className="h-px w-12 bg-luxury-gold"></div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-white leading-none mb-4"
        >
          Experience
          <br />
          <span className="gradient-text font-bold">Luxury</span>
          <br />
          <em className="font-light text-white/90">Like Never Before</em>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center gap-4 my-6"
        >
          <div className="h-px w-20 bg-luxury-gold opacity-70"></div>
          <div className="w-2 h-2 bg-luxury-gold rotate-45"></div>
          <div className="h-px w-20 bg-luxury-gold opacity-70"></div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-light"
        >
          Two exclusive private villas nestled in Maharashtra's finest hill stations.
          <br className="hidden sm:block" />
          Yours to escape into, yours alone to discover.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <button
            id="hero-book-now"
            onClick={handleBookNow}
            className="btn-gold text-sm px-10 py-4 min-w-[180px]"
          >
            Book Now
          </button>
          <button
            id="hero-explore"
            onClick={handleExplore}
            className="btn-luxury-outline border-white text-white hover:bg-white hover:text-luxury-charcoal text-sm px-10 py-4 min-w-[180px]"
          >
            Explore Villas
          </button>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex gap-8 sm:gap-16 mt-12"
        >
          {[
            { value: '2', label: 'Exclusive Villas' },
            { value: '5★', label: 'Average Rating' },
            { value: '500+', label: 'Happy Guests' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl sm:text-4xl font-bold text-luxury-gold">{stat.value}</div>
              <div className="text-white/60 text-xs tracking-wider uppercase mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors duration-300 scroll-indicator"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-[0.3em] uppercase">Discover</span>
        <ChevronDown className="w-5 h-5" />
      </motion.button>
    </section>
  );
}
