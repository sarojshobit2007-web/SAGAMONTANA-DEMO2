import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BedDouble, Users, MapPin, IndianRupee, ArrowRight, CheckCircle2 } from 'lucide-react';
import { villas } from '../data/mockData';

export default function FeaturedVillas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const handleBookNow = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="villas" className="section-padding bg-white">
      <div className="container-luxury">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">Our Collection</span>
            <div className="h-px w-12 bg-luxury-gold"></div>
          </div>
          <h2 className="section-title mb-4">Featured <span className="text-luxury-red italic">Villas</span></h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Two extraordinary retreats, each a world unto itself
          </p>
        </motion.div>

        {/* Villa Cards */}
        <div className="space-y-20">
          {villas.map((villa, index) => (
            <motion.div
              key={villa.id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: index * 0.2 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-card-hover group overflow-hidden ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative img-zoom-container ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={villa.heroImage}
                  alt={villa.name}
                  className="w-full h-64 sm:h-80 lg:h-full min-h-[400px] object-cover img-zoom"
                  loading="lazy"
                />
                {/* Badge */}
                <div className="absolute top-6 left-6">
                  <div className={`px-4 py-1.5 text-xs font-bold tracking-widest uppercase ${
                    villa.available ? 'bg-emerald-500 text-white' : 'bg-gray-700 text-white'
                  }`}>
                    {villa.available ? '✓ Available' : 'Fully Booked'}
                  </div>
                </div>
                {/* Price Overlay */}
                <div className="absolute bottom-6 right-6 bg-luxury-red text-white px-5 py-3 text-center">
                  <div className="text-xs opacity-80 tracking-widest uppercase">From</div>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="w-4 h-4" />
                    <span className="font-bold text-xl">{villa.pricePerNight.toLocaleString()}</span>
                  </div>
                  <div className="text-xs opacity-80">/night</div>
                </div>
              </div>

              {/* Content */}
              <div className={`bg-white p-8 sm:p-10 xl:p-14 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                {/* Location */}
                <div className="flex items-center gap-2 text-luxury-gold mb-3">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-medium tracking-wider uppercase">{villa.location}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl xl:text-5xl font-bold text-luxury-charcoal mb-2">
                  {villa.name}
                </h3>
                <p className="font-display text-lg italic text-gray-400 mb-5">{villa.tagline}</p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-luxury-gold via-luxury-gold/50 to-transparent mb-6 w-2/3"></div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">{villa.shortDescription}</p>

                {/* Key Details */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  <div className="text-center p-3 bg-luxury-cream">
                    <BedDouble className="w-5 h-5 text-luxury-red mx-auto mb-1" />
                    <div className="font-bold text-luxury-charcoal">{villa.bedrooms}</div>
                    <div className="text-gray-500 text-xs">Bedrooms</div>
                  </div>
                  <div className="text-center p-3 bg-luxury-cream">
                    <Users className="w-5 h-5 text-luxury-red mx-auto mb-1" />
                    <div className="font-bold text-luxury-charcoal">{villa.maxGuests}</div>
                    <div className="text-gray-500 text-xs">Max Guests</div>
                  </div>
                  <div className="text-center p-3 bg-luxury-cream col-span-2 sm:col-span-2">
                    <div className="text-xs text-gray-500 mb-1">Weekday / Weekend</div>
                    <div className="flex items-center justify-center gap-2 font-bold text-luxury-charcoal">
                      <span>₹{(villa.weekdayPrice/1000).toFixed(0)}K</span>
                      <span className="text-gray-400">/</span>
                      <span>₹{(villa.weekendPrice/1000).toFixed(0)}K</span>
                    </div>
                    <div className="text-gray-500 text-xs">per night</div>
                  </div>
                </div>

                {/* Top Amenities */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {villa.amenities.slice(0, 5).map((amenity) => (
                    <span
                      key={amenity}
                      className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 border border-gray-100 px-3 py-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-luxury-gold" />
                      {amenity}
                    </span>
                  ))}
                  <span className="text-xs text-luxury-red font-medium px-3 py-1 border border-luxury-red/30 bg-luxury-red/5">
                    +{villa.amenities.length - 5} more
                  </span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    id={`book-${villa.id}`}
                    onClick={handleBookNow}
                    className="btn-luxury flex items-center justify-center gap-2 text-xs"
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    id={`details-${villa.id}`}
                    onClick={handleBookNow}
                    className="btn-luxury-outline text-xs"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
