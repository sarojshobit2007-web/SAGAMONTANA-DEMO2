import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { villaContact } from '../data/mockData';

export default function FloatingCTA() {
  const [showMenu, setShowMenu] = useState(false);

  const whatsappUrl = `https://wa.me/${villaContact.whatsapp}?text=${encodeURIComponent('Hello! I\'m interested in booking a villa at Saga Montana. Could you please share availability?')}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Popup Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="flex flex-col gap-2 items-end"
          >
            {/* WhatsApp */}
            <a
              id="floating-whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white shadow-2xl pl-4 pr-5 py-3 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-8 h-8 bg-[#25D366] rounded-full flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-luxury-charcoal">WhatsApp</p>
                <p className="text-xs text-gray-400">Chat with us</p>
              </div>
            </a>

            {/* Call */}
            <a
              id="floating-call"
              href={`tel:${villaContact.whatsapp}`}
              className="flex items-center gap-3 bg-white shadow-2xl pl-4 pr-5 py-3 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-8 h-8 bg-luxury-red rounded-full flex items-center justify-center">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-luxury-charcoal">Call Now</p>
                <p className="text-xs text-gray-400">{villaContact.phone}</p>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB Button */}
      <motion.button
        id="floating-fab"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowMenu(!showMenu)}
        className="floating-btn text-white shadow-2xl"
        aria-label="Contact options"
      >
        <AnimatePresence mode="wait">
          {showMenu ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Ping indicator */}
      {!showMenu && (
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-luxury-red rounded-full animate-ping"></span>
      )}
    </div>
  );
}
