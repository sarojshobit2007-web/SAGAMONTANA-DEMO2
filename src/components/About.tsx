import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Heart, Clock, Users } from 'lucide-react';

const stats = [
  { icon: Award, value: '15+', label: 'Years of Excellence' },
  { icon: Heart, value: '500+', label: 'Happy Families' },
  { icon: Clock, value: '24/7', label: 'Concierge Service' },
  { icon: Users, value: '2', label: 'Exclusive Villas' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding bg-luxury-cream overflow-hidden">
      <div className="container-luxury">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative z-10 img-zoom-container rounded-none overflow-hidden shadow-card-hover">
              <img
                src="/about/backyard.png"
                alt="Private backyard with landscape lighting at night"
                className="w-full h-[500px] sm:h-[600px] object-cover img-zoom"
                loading="lazy"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 glass-card p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-luxury-gold flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Luxury Living Award</p>
                    <p className="text-white/70 text-xs">Best Private Villa 2024 – Maharashtra Tourism</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Small Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="absolute -bottom-8 -right-6 sm:-right-10 w-40 sm:w-52 h-40 sm:h-52 z-20 shadow-card-hover img-zoom-container"
            >
              <img
                src="/about/wall-art.png"
                alt="Curated wall art with spotlight lighting"
                className="w-full h-full object-cover img-zoom"
                loading="lazy"
              />
            </motion.div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-luxury-gold/30 hidden sm:block"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-luxury-red/20 hidden sm:block" style={{ marginRight: '3rem' }}></div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
            className="pt-8 lg:pt-0"
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-luxury-gold"></div>
              <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">Our Story</span>
            </div>

            <h2 className="section-title mb-6">
              Where Heritage
              <br />
              <span className="text-luxury-red italic">Meets Luxury</span>
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
              <p>
                Born from a vision to create India's most exclusive private villa experience, Saga Montana was founded with a singular purpose — to offer discerning travelers a haven of absolute luxury, privacy, and unparalleled natural beauty.
              </p>
              <p>
                Our two extraordinary estates, Villa Marigold and Villa Aurora, are perched among the misty peaks of Maharashtra's finest hill stations. Each villa is a meticulously crafted masterpiece, where architectural brilliance meets the raw grandeur of the Sahyadri landscape.
              </p>
              <p>
                We don't simply rent villas. We curate <em className="text-luxury-red font-medium">experiences</em> — bespoke, personal, and unforgettable. From your first inquiry to your final farewell, every moment is orchestrated with care.
              </p>
            </div>

            {/* Quote */}
            <div className="border-l-4 border-luxury-gold pl-6 mb-10">
              <p className="font-display text-xl text-luxury-charcoal italic leading-relaxed">
                "A private villa should feel like the whole world belongs only to you — that is the Saga Montana promise."
              </p>
              <p className="text-luxury-gold text-sm font-medium mt-2">— Vikram Singh, Founder</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white shadow-sm hover:shadow-luxury transition-shadow duration-300"
                >
                  <div className="w-10 h-10 bg-luxury-red/10 flex items-center justify-center flex-shrink-0">
                    <stat.icon className="w-5 h-5 text-luxury-red" />
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold text-luxury-charcoal">{stat.value}</div>
                    <div className="text-gray-500 text-xs leading-tight">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
