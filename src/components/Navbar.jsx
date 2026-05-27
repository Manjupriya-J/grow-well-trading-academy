// ─── Navbar Component ───────────────────────────────────────────────────────
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, TrendingUp } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Track scroll position for navbar background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-gold-500/10 shadow-[0_10px_40px_rgba(0,0,0,0.6)]'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* ── Logo ── */}
<Link
  to="/"
  aria-label="Grow Well Trading Academy - Home"
  className="flex items-center gap-4 group"
>
  {/* Logo Icon */}
  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-600 flex items-center justify-center shadow-[0_0_35px_rgba(255,215,0,0.45)] group-hover:scale-110 transition-all duration-500">
    
    <TrendingUp
      className="w-7 h-7 text-black"
      strokeWidth={3}
    />

    {/* Glow */}
    <div className="absolute inset-0 rounded-2xl bg-yellow-400/40 blur-xl opacity-70 group-hover:opacity-100 transition duration-500"></div>
  </div>

  {/* Text */}
  <div className="flex flex-col leading-tight">

    <span className="text-2xl md:text-3xl font-black tracking-tight bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(255,215,0,0.35)]">
      Grow Well
    </span>

    <span className="text-[11px] md:text-xs uppercase tracking-[0.35em] text-yellow-100/70 font-semibold mt-1">
      Trading Academy
    </span>

  </div>
</Link>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden md:flex items-center gap-1" role="menubar">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                role="menuitem"
                className={`relative px-4 py-2 rounded-lg text-sm font-body font-500 transition-all duration-300 group ${
                  location.pathname === link.to
                    ? 'text-gold-400'
                    : 'text-cream-100/70 hover:text-cream-50'
                }`}
              >
                {link.label}
                {/* Active underline */}
                <span
                  className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full bg-gold-gradient transition-all duration-300 ${
                    location.pathname === link.to ? 'w-6' : 'w-0 group-hover:w-4'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* ── CTA + Mobile Toggle ── */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-body font-600 bg-gold-gradient text-charcoal-900 shadow-gold hover:shadow-gold-lg hover:scale-105 active:scale-95 transition-all duration-300"
              aria-label="Book a free consultation"
            >
              Book Free Consultation
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-cream-50 hover:text-gold-400 transition-colors"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="md:hidden border-t border-gold-500/10 bg-charcoal-900/98 backdrop-blur-xl overflow-hidden"
            role="menu"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={link.to}
                    role="menuitem"
                    className={`flex items-center px-4 py-3 rounded-xl text-base font-body font-500 transition-all duration-200 ${
                      location.pathname === link.to
                        ? 'bg-gold-500/10 text-gold-400'
                        : 'text-cream-100/70 hover:bg-white/5 hover:text-cream-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="pt-2"
              >
                <Link
                  to="/contact"
                  className="flex items-center justify-center w-full px-5 py-3 rounded-xl text-base font-body font-600 bg-gold-gradient text-charcoal-900 shadow-gold"
                  aria-label="Book a free consultation"
                >
                  Book Free Consultation
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;