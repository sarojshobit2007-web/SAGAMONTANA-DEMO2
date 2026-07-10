import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Phone, MessageCircle, Mail, MapPin, Send, CheckCircle2, Calendar, Users, User
} from 'lucide-react';
import { villaContact } from '../data/mockData';

interface FormData {
  name: string;
  phone: string;
  email: string;
  guests: string;
  checkin: string;
  checkout: string;
  villa: string;
  message: string;
}

const initialForm: FormData = {
  name: '', phone: '', email: '', guests: '',
  checkin: '', checkout: '', villa: 'Villa Marigold', message: ''
};

export default function Booking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState<FormData>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setShowSuccess(true);
    setForm(initialForm);
    setTimeout(() => setShowSuccess(false), 6000);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello! I'm interested in booking a villa at Saga Montana.\n\nName: ${form.name || '[Your Name]'}\nCheck-in: ${form.checkin || '[Date]'}\nCheck-out: ${form.checkout || '[Date]'}\nGuests: ${form.guests || '[Number]'}\nVilla: ${form.villa}\n\nPlease share availability.`
  );

  return (
    <section id="contact" className="section-padding bg-luxury-charcoal overflow-hidden">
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
            <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">Reserve Your Stay</span>
            <div className="h-px w-12 bg-luxury-gold"></div>
          </div>
          <h2 className="section-title text-white mb-4">
            Make an <span className="gradient-text italic">Inquiry</span>
          </h2>
          <p className="text-white/50 text-lg font-display italic max-w-xl mx-auto">
            We respond to all inquiries within 30 minutes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 xl:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Card */}
            <div className="border border-white/10 p-8">
              <h3 className="font-serif text-2xl text-white mb-6">Get in Touch</h3>

              <div className="space-y-5">
                {/* Phone */}
                <a
                  href={`tel:${villaContact.whatsapp}`}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-luxury-red/20 group-hover:bg-luxury-red flex items-center justify-center transition-colors duration-300 flex-shrink-0">
                    <Phone className="w-5 h-5 text-luxury-gold" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Call Us</p>
                    <p className="text-white font-medium group-hover:text-luxury-gold transition-colors">
                      {villaContact.phone}
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${villaContact.whatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-[#25D366]/20 group-hover:bg-[#25D366] flex items-center justify-center transition-colors duration-300 flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider mb-1">WhatsApp</p>
                    <p className="text-white font-medium group-hover:text-[#25D366] transition-colors">
                      {villaContact.phone}
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${villaContact.email}`}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-luxury-gold/10 group-hover:bg-luxury-gold/30 flex items-center justify-center transition-colors duration-300 flex-shrink-0">
                    <Mail className="w-5 h-5 text-luxury-gold" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Email</p>
                    <p className="text-white font-medium group-hover:text-luxury-gold transition-colors text-sm">
                      {villaContact.email}
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/5 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-luxury-gold" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Address</p>
                    <p className="text-white/80 text-sm leading-relaxed">{villaContact.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick CTA Buttons */}
            <div className="space-y-3">
              <a
                id="whatsapp-cta"
                href={`https://wa.me/${villaContact.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white font-bold tracking-widest uppercase text-sm hover:bg-[#1da851] transition-colors duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp
              </a>
              <a
                id="call-cta"
                href={`tel:${villaContact.whatsapp}`}
                className="flex items-center justify-center gap-3 w-full py-4 border border-white/20 text-white font-bold tracking-widest uppercase text-sm hover:bg-white/10 transition-colors duration-300"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                id="maps-cta"
                href={villaContact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 border border-luxury-gold/30 text-luxury-gold font-bold tracking-widest uppercase text-sm hover:bg-luxury-gold/10 transition-colors duration-300"
              >
                <MapPin className="w-5 h-5" />
                Open Google Maps
              </a>
            </div>

            {/* Working Hours */}
            <div className="border border-white/10 p-6">
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Working Hours</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-white/70">
                  <span>Weekdays</span>
                  <span className="text-luxury-gold">{villaContact.workingHours.weekdays}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Weekends</span>
                  <span className="text-luxury-gold">{villaContact.workingHours.weekends}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Response Time</span>
                  <span className="text-emerald-400">{villaContact.workingHours.response}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/5 border border-white/10 p-8 sm:p-10">
              <h3 className="font-serif text-2xl text-white mb-2">Send an Inquiry</h3>
              <p className="text-white/50 text-sm mb-8">Fill in your details and we'll get back to you promptly.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm focus:border-luxury-gold outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm focus:border-luxury-gold outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm focus:border-luxury-gold outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Villa & Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="villa" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                      Select Villa
                    </label>
                    <select
                      id="villa"
                      name="villa"
                      value={form.villa}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white text-sm focus:border-luxury-gold outline-none transition-colors appearance-none"
                    >
                      <option value="Villa Marigold" className="bg-luxury-charcoal">Villa Marigold</option>
                      <option value="Villa Aurora" className="bg-luxury-charcoal">Villa Aurora</option>
                      <option value="Both Villas" className="bg-luxury-charcoal">Both Villas</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="guests" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                      Number of Guests
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        id="guests"
                        name="guests"
                        type="number"
                        min="1"
                        max="16"
                        value={form.guests}
                        onChange={handleChange}
                        placeholder="e.g. 8"
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm focus:border-luxury-gold outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="checkin" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                      Check-in Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        id="checkin"
                        name="checkin"
                        type="date"
                        value={form.checkin}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white text-sm focus:border-luxury-gold outline-none transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="checkout" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                      Check-out Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        id="checkout"
                        name="checkout"
                        type="date"
                        value={form.checkout}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white text-sm focus:border-luxury-gold outline-none transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your plans, special requirements, or any questions..."
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm focus:border-luxury-gold outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  id="submit-inquiry"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-3 btn-gold py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-luxury-charcoal/40 border-t-luxury-charcoal rounded-full animate-spin"></div>
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Inquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-6 right-6 z-50 bg-white shadow-2xl border-l-4 border-emerald-500 p-5 max-w-sm toast-enter"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-luxury-charcoal mb-1">Inquiry Sent Successfully!</p>
                <p className="text-gray-500 text-sm">
                  Thank you! Our team will contact you within 30 minutes. You can also reach us directly on WhatsApp.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
