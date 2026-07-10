import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Waves, UtensilsCrossed, Droplets, Landmark, ShoppingBag,
  Plane, Building2, Church
} from 'lucide-react';
import { nearbyAttractions } from '../data/mockData';

const iconMap: Record<string, React.ElementType> = {
  Waves, UtensilsCrossed, Droplets, Landmark, ShoppingBag, Plane, Building2, Church
};

const categoryColors: Record<string, string> = {
  Nature: 'bg-emerald-100 text-emerald-700',
  Dining: 'bg-amber-100 text-amber-700',
  Heritage: 'bg-purple-100 text-purple-700',
  Shopping: 'bg-pink-100 text-pink-700',
  Transport: 'bg-blue-100 text-blue-700',
  City: 'bg-gray-100 text-gray-700',
};

export default function Nearby() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="nearby" className="section-padding bg-white">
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
            <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">Explore More</span>
            <div className="h-px w-12 bg-luxury-gold"></div>
          </div>
          <h2 className="section-title mb-4">
            Nearby <span className="text-luxury-red italic">Attractions</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Discover the wonders that surround your private sanctuary
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {nearbyAttractions.map((attraction, index) => {
            const Icon = iconMap[attraction.icon] || Building2;
            const colorClass = categoryColors[attraction.category] || 'bg-gray-100 text-gray-700';

            return (
              <motion.div
                key={attraction.name}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-6 border border-gray-100 hover:border-luxury-gold/40 hover:shadow-card transition-all duration-400 bg-white"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-luxury-red/8 group-hover:bg-luxury-red/15 flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-luxury-red" />
                </div>

                {/* Category Badge */}
                <span className={`text-xs font-medium px-3 py-1 ${colorClass} mb-3 inline-block`}>
                  {attraction.category}
                </span>

                <h3 className="font-semibold text-luxury-charcoal text-lg mb-2 group-hover:text-luxury-red transition-colors duration-300">
                  {attraction.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{attraction.description}</p>

                {/* Distance */}
                <div className="flex items-center gap-2 text-luxury-gold">
                  <div className="w-1.5 h-1.5 bg-luxury-gold rounded-full"></div>
                  <span className="text-sm font-semibold">{attraction.distance}</span>
                  <span className="text-gray-400 text-xs">from villa</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Map CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            id="view-on-map-btn"
            href="https://maps.google.com/?q=Mahabaleshwar,Maharashtra,India"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-luxury-outline"
          >
            View on Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  );
}
