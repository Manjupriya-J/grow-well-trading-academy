// ─── Floating Buttons: WhatsApp + Back To Top ───────────────────────────────
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { WhatsAppIcon } from './SocialLinks';

const FloatingWhatsApp = () => {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* ── WhatsApp Floating Button ── */}
      <motion.a
        href="https://wa.me/919876543210?text=Hi!%20I%20saw%20your%20website%20and%20I'm%20interested%20in%20your%20trading%20courses."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 20 }}
        className="whatsapp-btn"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" aria-hidden="true" />
        <WhatsAppIcon className="w-7 h-7 text-white relative z-10" />
      </motion.a>

      {/* ── Back to Top Button ── */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="back-to-top"
          >
            <ArrowUp className="w-4 h-4 text-gold-400" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingWhatsApp;