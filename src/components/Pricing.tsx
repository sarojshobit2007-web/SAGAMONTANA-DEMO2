import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { IndianRupee, Check, ArrowRight } from 'lucide-react';
import { villas } from '../data/mockData';

const pricingPlans = [
  {
    label: "Weekday",
    subtitle: "Mon – Thu",
    villa1: villas[0].weekdayPrice,
    villa2: villas[1].weekdayPrice,
    popular: false,
    badge: null,
  },
  {
    label: "Weekend",
    subtitle: "Fri – Sun",
    villa1: villas[0].weekendPrice,
    villa2: villas[1].weekendPrice,
    popular: true,
    badge: "Most Popular",
  },
  {
    label: "Holiday",
    subtitle: "Peak Season",
    villa1: villas[0].holidayPrice,
    villa2: villas[1].holidayPrice,
    popular: false,
    badge: null,
  },
];

const inclusions = [
  "All amenities included",
  "Daily housekeeping",
  "Gourmet breakfast",
  "Dedicated butler",
  "High-speed WiFi",
  "Airport transfer (on request)",
];

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const handleBook = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="section-padding bg-luxury-soft-white overflow-hidden">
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
            <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">Pricing</span>
            <div className="h-px w-12 bg-luxury-gold"></div>
          </div>
          <h2 className="section-title mb-4">
            Transparent <span className="text-luxury-red italic">Rates</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            All-inclusive pricing with no hidden fees
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-end">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.label}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative bg-white ${
                plan.popular
                  ? 'pricing-popular border-2 border-luxury-red shadow-luxury'
                  : 'border border-gray-100 shadow-card'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-luxury-red text-white text-xs font-bold tracking-widest uppercase px-5 py-1 whitespace-nowrap">
                  {plan.badge}
                </div>
              )}

              <div className={`p-8 ${plan.popular ? 'pt-10' : ''}`}>
                <h3 className="font-serif text-2xl font-bold text-luxury-charcoal mb-1">{plan.label}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.subtitle}</p>

                {/* Villa 1 */}
                <div className="mb-4 pb-4 border-b border-gray-100">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Villa Marigold</p>
                  <div className="flex items-end gap-1">
                    <IndianRupee className="w-5 h-5 text-luxury-charcoal mb-1" />
                    <span className="font-display text-3xl font-bold text-luxury-charcoal">{plan.villa1.toLocaleString()}</span>
                  </div>
                  <span className="text-gray-400 text-xs">per night</span>
                </div>

                {/* Villa 2 */}
                <div className="mb-6 pb-6 border-b border-gray-100">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Villa Aurora</p>
                  <div className="flex items-end gap-1">
                    <IndianRupee className="w-5 h-5 text-luxury-charcoal mb-1" />
                    <span className="font-display text-3xl font-bold text-luxury-charcoal">{plan.villa2.toLocaleString()}</span>
                  </div>
                  <span className="text-gray-400 text-xs">per night</span>
                </div>

                {/* Inclusions */}
                <ul className="space-y-2 mb-8">
                  {inclusions.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-gray-600 text-sm">
                      <Check className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  id={`pricing-book-${plan.label.toLowerCase()}`}
                  onClick={handleBook}
                  className={`w-full flex items-center justify-center gap-2 py-3 text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                    plan.popular
                      ? 'bg-luxury-red text-white hover:bg-luxury-red-dark'
                      : 'border-2 border-luxury-charcoal text-luxury-charcoal hover:bg-luxury-charcoal hover:text-white'
                  }`}
                >
                  Book This Rate
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Fees */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white border border-gray-100 p-8 shadow-card"
        >
          <h3 className="font-serif text-xl font-bold text-luxury-charcoal mb-6 text-center">Additional Information</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { label: "Cleaning Fee", value1: "₹5,000", value2: "₹7,500", note: "Per stay" },
              { label: "Security Deposit", value1: "₹50,000", value2: "₹75,000", note: "Fully refundable" },
              { label: "GST", value1: "18%", value2: "18%", note: "Applicable on total" },
              { label: "Min Stay", value1: "2 nights", value2: "2 nights", note: "Peak: 3 nights" },
            ].map((fee) => (
              <div key={fee.label} className="p-4 bg-luxury-cream">
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">{fee.label}</p>
                <p className="font-bold text-luxury-charcoal">{fee.value1} / {fee.value2}</p>
                <p className="text-xs text-gray-400 mt-1">{fee.note}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
