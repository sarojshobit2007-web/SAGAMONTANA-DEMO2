import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { villaContact } from '../data/mockData';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Villas', href: '#villas' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Nearby', href: '#nearby' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
      
      // Track active section
      const sections = navLinks.map(link => link.href.substring(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(section);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container-luxury flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="w-10 h-10 bg-luxury-red flex items-center justify-center">
                <span className="text-luxury-gold font-display font-bold text-lg leading-none">S</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-luxury-gold"></div>
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-lg font-bold leading-tight tracking-wider transition-colors duration-300 ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}>
                SAGA MONTANA
              </span>
              <span className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                isScrolled ? 'text-luxury-gold' : 'text-luxury-gold-light'
              }`}>
                Villas & Estates
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`nav-link text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${
                  isScrolled ? 'text-luxury-charcoal hover:text-luxury-red' : 'text-white/90 hover:text-white'
                } ${activeSection === link.href.substring(1) ? 'text-luxury-gold' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Phone - visible on medium+ */}
            <a
              href={`tel:${villaContact.whatsapp}`}
              className={`hidden md:flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                isScrolled ? 'text-luxury-charcoal hover:text-luxury-red' : 'text-white/90 hover:text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:block">{villaContact.phone}</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className={`hidden sm:block text-xs font-bold tracking-[0.15em] uppercase px-6 py-2.5 transition-all duration-300 ${
                isScrolled
                  ? 'bg-luxury-red text-white hover:bg-luxury-red-dark'
                  : 'bg-luxury-gold text-luxury-charcoal hover:bg-luxury-gold-dark'
              }`}
            >
              Book Now
            </a>

            {/* Hamburger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 transition-colors duration-300 ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-luxury-charcoal mobile-menu-overlay"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {/* Logo */}
              <div className="mb-4 flex flex-col items-center">
                <span className="font-serif text-3xl text-white tracking-wider">SAGA MONTANA</span>
                <div className="gold-divider mt-2"></div>
                <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase mt-2">Villas & Estates</span>
              </div>

              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-white text-xl font-light tracking-[0.2em] uppercase hover:text-luxury-gold transition-colors duration-300"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                onClick={(e) => handleNavClick(e, '#contact')}
                className="mt-4 btn-gold"
              >
                Book Now
              </motion.a>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-2 text-white/70"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">{villaContact.phone}</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
