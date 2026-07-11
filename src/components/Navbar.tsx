import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, User, LayoutDashboard, LogOut } from 'lucide-react'
import { villaContact } from '../data/mockData'
import { useAuth } from '../context/AuthContext'

const sectionLinks = [
  { label: 'Home', target: 'home' },
  { label: 'Villas', target: 'villas' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'Amenities', target: 'amenities' },
  { label: 'Nearby', target: 'nearby' },
  { label: 'Reviews', target: 'reviews' },
  { label: 'Contact', target: 'contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const navigate = useNavigate()
  const location = useLocation()
  const { session, isAdmin, profile, signOut } = useAuth()

  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
      if (!isHome) return
      const sections = sectionLinks.map((l) => l.target)
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section)
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(section)
          break
        }
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHome])

  const goToSection = (target: string) => {
    setIsMenuOpen(false)
    if (isHome) {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      navigate(target === 'home' ? '/' : `/#${target}`)
      // Allow route change to render, then scroll
      setTimeout(() => {
        if (target === 'home') window.scrollTo({ top: 0 })
        else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
      }, 200)
    }
  }

  const solid = isScrolled || !isHome

  const handleSignOut = async () => {
    await signOut()
    setIsMenuOpen(false)
    navigate('/')
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          solid ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container-luxury flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" onClick={() => window.scrollTo({ top: 0 })}>
            <div className="relative">
              <div className="w-10 h-10 bg-luxury-red flex items-center justify-center">
                <span className="text-luxury-gold font-display font-bold text-lg leading-none">S</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-luxury-gold" />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-lg font-bold leading-tight tracking-wider transition-colors duration-300 ${
                  solid ? 'text-luxury-charcoal' : 'text-white'
                }`}
              >
                SAGA MONTANA
              </span>
              <span
                className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                  solid ? 'text-luxury-gold' : 'text-luxury-gold-light'
                }`}
              >
                Villas &amp; Estates
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7">
            {sectionLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => goToSection(link.target)}
                className={`nav-link text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${
                  solid ? 'text-luxury-charcoal hover:text-luxury-red' : 'text-white/90 hover:text-white'
                } ${isHome && activeSection === link.target ? 'text-luxury-gold' : ''}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Account + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link
                to="/admin"
                className={`hidden md:flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  solid ? 'text-luxury-charcoal hover:text-luxury-red' : 'text-white/90 hover:text-white'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Admin
              </Link>
            )}

            {session ? (
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  to="/account"
                  className={`flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    solid ? 'text-luxury-charcoal hover:text-luxury-red' : 'text-white/90 hover:text-white'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {profile?.full_name?.split(' ')[0] || 'Account'}
                </Link>
                <button
                  onClick={handleSignOut}
                  className={`p-2 transition-colors ${
                    solid ? 'text-luxury-charcoal hover:text-luxury-red' : 'text-white/90 hover:text-white'
                  }`}
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className={`hidden sm:flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  solid ? 'text-luxury-charcoal hover:text-luxury-red' : 'text-white/90 hover:text-white'
                }`}
              >
                <User className="w-4 h-4" />
                Sign In
              </Link>
            )}

            <Link
              to="/villas"
              className={`hidden sm:block text-xs font-bold tracking-[0.15em] uppercase px-6 py-2.5 transition-all duration-300 ${
                solid
                  ? 'bg-luxury-red text-white hover:bg-luxury-red-dark'
                  : 'bg-luxury-gold text-luxury-charcoal hover:bg-luxury-gold-dark'
              }`}
            >
              Book Now
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 transition-colors duration-300 ${solid ? 'text-luxury-charcoal' : 'text-white'}`}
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
            className="fixed inset-0 z-40 bg-luxury-charcoal mobile-menu-overlay overflow-y-auto"
          >
            <div className="flex flex-col items-center justify-center min-h-full gap-6 py-24">
              <div className="mb-2 flex flex-col items-center">
                <span className="font-serif text-3xl text-white tracking-wider">SAGA MONTANA</span>
                <div className="gold-divider mt-2" />
                <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase mt-2">Villas &amp; Estates</span>
              </div>

              {sectionLinks.map((link, index) => (
                <motion.button
                  key={link.target}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => goToSection(link.target)}
                  className="text-white text-xl font-light tracking-[0.2em] uppercase hover:text-luxury-gold transition-colors duration-300"
                >
                  {link.label}
                </motion.button>
              ))}

              <div className="flex flex-col items-center gap-4 mt-2">
                <Link to="/villas" onClick={() => setIsMenuOpen(false)} className="btn-gold">
                  Book Now
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white/90 text-sm tracking-wider uppercase flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                  </Link>
                )}
                {session ? (
                  <>
                    <Link
                      to="/account"
                      onClick={() => setIsMenuOpen(false)}
                      className="text-white/90 text-sm tracking-wider uppercase flex items-center gap-2"
                    >
                      <User className="w-4 h-4" /> My Account
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="text-white/60 text-sm tracking-wider uppercase flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white/90 text-sm tracking-wider uppercase flex items-center gap-2"
                  >
                    <User className="w-4 h-4" /> Sign In
                  </Link>
                )}
                <div className="flex items-center gap-2 text-white/60 mt-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{villaContact.phone}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
