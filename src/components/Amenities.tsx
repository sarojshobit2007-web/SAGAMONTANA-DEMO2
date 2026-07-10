import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Wifi, Mountain, Car, UtensilsCrossed, Wind, Tv,
  Leaf, Flame, Sparkles, Shield, Bath
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Wifi, Mountain, Car, UtensilsCrossed, Wind, Tv,
  Leaf, Flame, Sparkles, Shield, Bath
};

const amenities = [
  { icon: "Wifi", name: "Free WiFi", description: "High-speed fiber optic connection" },
  { icon: "Mountain", name: "Mountain View", description: "Panoramic Sahyadri range views" },
  { icon: "Car", name: "Secure Parking", description: "Covered parking for 6 vehicles" },
  { icon: "UtensilsCrossed", name: "Gourmet Kitchen", description: "Fully equipped luxury kitchen" },
  { icon: "Wind", name: "Air Conditioning", description: "Central climate control system" },
  { icon: "Tv", name: "Smart TV", description: "4K Smart TV in every room" },
  { icon: "Leaf", name: "Private Backyard", description: "Spacious private outdoor space for relaxation" },
  { icon: "Flame", name: "BBQ Area", description: "Outdoor grill with seating" },
  { icon: "Shield", name: "24/7 Security", description: "Round-the-clock security team" },
  { icon: "Bath", name: "Luxury Bathroom", description: "Rain shower & soaking tub" },
];

export default function Amenities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="amenities" className="section-padding bg-luxury-charcoal overflow-hidden">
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
            <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">World Class</span>
            <div className="h-px w-12 bg-luxury-gold"></div>
          </div>
          <h2 className="section-title text-white mb-4">
            Premium <span className="gradient-text italic">Amenities</span>
          </h2>
          <p className="section-subtitle text-white/50 max-w-2xl mx-auto">
            Every detail curated for your ultimate comfort and indulgence
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {amenities.map((amenity, index) => {
            const Icon = iconMap[amenity.icon] || Sparkles;
            return (
              <motion.div
                key={amenity.name}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="amenity-card group p-6 text-center border border-white/10 hover:border-luxury-gold/50 hover:bg-white/5 cursor-default transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-luxury-red/10 group-hover:bg-luxury-gold/20 transition-colors duration-300 rounded-none">
                  <Icon className="w-6 h-6 text-luxury-gold" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{amenity.name}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{amenity.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-white/50 text-sm mb-6">Experience all these amenities and more at Saga Montana Villas</p>
          <button
            id="amenities-book-btn"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gold"
          >
            Inquire About a Stay
          </button>
        </motion.div>
      </div>
    </section>
  );
}
