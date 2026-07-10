import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, Twitter, Heart, Phone, Mail, MapPin } from 'lucide-react';
import { villaContact } from '../data/mockData';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Villas', href: '#villas' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Nearby', href: '#nearby' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: Instagram, href: villaContact.instagram, label: 'Instagram' },
  { icon: Facebook, href: villaContact.facebook, label: 'Facebook' },
  { icon: Youtube, href: villaContact.youtube, label: 'YouTube' },
  { icon: Twitter, href: villaContact.twitter, label: 'X (Twitter)' },
];

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-charcoal-light text-white">
      {/* Main Footer */}
      <div className="container-luxury py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="w-10 h-10 bg-luxury-red flex items-center justify-center">
                  <span className="text-luxury-gold font-display font-bold text-lg">S</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-luxury-gold"></div>
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-white tracking-wider">SAGA MONTANA</p>
                <p className="text-luxury-gold text-xs tracking-[0.2em] uppercase">Villas & Estates</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              India's most exclusive private villa retreats, nestled in the majestic hills of Maharashtra. Two extraordinary estates for those who demand nothing but the finest.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-[0.2em] mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-white/50 hover:text-luxury-gold text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-luxury-gold/0 group-hover:bg-luxury-gold/60 transition-all duration-300"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Villas */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-[0.2em] mb-6">Our Villas</h3>
            <div className="space-y-5">
              {['Villa Marigold', 'Villa Aurora'].map((villa, i) => (
                <div key={villa}>
                  <p className="text-white font-medium text-sm mb-1">{villa}</p>
                  <p className="text-white/40 text-xs">{i === 0 ? 'Mahabaleshwar, Maharashtra' : 'Lonavala, Maharashtra'}</p>
                  <p className="text-luxury-gold text-xs mt-1">From ₹{i === 0 ? '35,000' : '50,000'}/night</p>
                </div>
              ))}

              <div className="pt-4 border-t border-white/10">
                <p className="text-white/50 text-xs mb-2 uppercase tracking-wider">Check-in / Check-out</p>
                <p className="text-white text-sm">2:00 PM / 11:00 AM</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-[0.2em] mb-6">Contact Us</h3>
            <div className="space-y-4">
              <a href={`tel:${villaContact.whatsapp}`} className="flex items-center gap-3 group">
                <Phone className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                <span className="text-white/60 group-hover:text-white text-sm transition-colors">{villaContact.phone}</span>
              </a>
              <a href={`mailto:${villaContact.email}`} className="flex items-center gap-3 group">
                <Mail className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                <span className="text-white/60 group-hover:text-white text-xs transition-colors break-all">{villaContact.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-luxury-gold flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-xs leading-relaxed">{villaContact.address}</span>
              </div>
            </div>

            <a
              href={`https://wa.me/${villaContact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 bg-[#25D366] text-white text-xs font-bold tracking-wider uppercase px-5 py-2.5 hover:bg-[#1da851] transition-colors duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-luxury py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white/40 text-xs text-center sm:text-left"
            >
              © {new Date().getFullYear()} Saga Montana Villas. All rights reserved.
              <span className="hidden sm:inline"> Crafted with </span>
              <Heart className="w-3 h-3 text-luxury-red inline mx-1" />
              <span className="hidden sm:inline">for luxury.</span>
            </motion.p>
            <div className="flex items-center gap-6 text-white/40 text-xs">
              <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-luxury-gold transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
