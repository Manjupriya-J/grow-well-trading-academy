// ─── Footer Component ───────────────────────────────────────────────────────
import { Link } from 'react-router-dom';
import { TrendingUp, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import SocialLinks from './SocialLinks';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Contact', to: '/contact' },
];

const courseLinks = [
  { label: 'Basic Course', to: '/courses' },
  { label: 'Basic Pro', to: '/courses' },
  { label: 'Advanced Course', to: '/courses' },
  { label: 'Advanced Pro', to: '/courses' },
  { label: 'Selling Mastery', to: '/courses' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative bg-charcoal-900 border-t border-gold-500/10 overflow-hidden"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="absolute inset-0 pattern-bg opacity-10" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-forest-800/15 blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" aria-label="Grow Well Trading Academy Home" className="inline-flex items-center gap-3 group mb-5">
              <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold">
                <TrendingUp className="w-5 h-5 text-charcoal-900" strokeWidth={2.5} />
              </div>
              <div>
                <span className="font-display font-700 text-base text-gold-gradient block leading-tight">Grow Well</span>
                <span className="font-body text-[10px] text-cream-100/40 tracking-widest uppercase">Trading Academy</span>
              </div>
            </Link>
            <p className="font-body text-sm text-cream-100/45 leading-relaxed mb-6">
              India's premium trading mentorship academy. We transform beginners into
              confident, profitable traders through live mentorship and proven strategies.
            </p>
            <SocialLinks size="md" />
            <div className="mt-5 inline-flex items-center gap-2 glass rounded-lg px-3 py-2 border border-gold-500/15">
              <span className="w-2 h-2 rounded-full bg-gold-400 flex-shrink-0" />
              <span className="text-[10px] font-body text-cream-100/40 tracking-wide">SEBI Registered Mentors</span>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick navigation links">
            <h3 className="font-display font-600 text-sm text-cream-50 mb-5 uppercase tracking-widest">Quick Links</h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="group flex items-center gap-2 text-sm font-body text-cream-100/45 hover:text-gold-400 transition-colors duration-200">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Courses */}
          <nav aria-label="Course links">
            <h3 className="font-display font-600 text-sm text-cream-50 mb-5 uppercase tracking-widest">Our Courses</h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {courseLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="group flex items-center gap-2 text-sm font-body text-cream-100/45 hover:text-gold-400 transition-colors duration-200">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-display font-600 text-sm text-cream-50 mb-5 uppercase tracking-widest">Contact Us</h3>
            <address className="not-italic flex flex-col gap-4">
              <a href="tel:+919876543210" className="flex items-start gap-3 group" aria-label="Call us">
                <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-3.5 h-3.5 text-gold-400/70" />
                </div>
                <div>
                  <p className="text-[10px] text-cream-100/30 font-body uppercase tracking-wide mb-0.5">Phone</p>
                  <p className="text-sm font-body text-cream-100/60 group-hover:text-gold-400 transition-colors">+91 98765 43210</p>
                </div>
              </a>
              <a href="mailto:info@growwelltrading.com" className="flex items-start gap-3 group" aria-label="Email us">
                <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-3.5 h-3.5 text-gold-400/70" />
                </div>
                <div>
                  <p className="text-[10px] text-cream-100/30 font-body uppercase tracking-wide mb-0.5">Email</p>
                  <p className="text-sm font-body text-cream-100/60 group-hover:text-gold-400 transition-colors break-all">info@growwelltrading.com</p>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-gold-400/70" />
                </div>
                <div>
                  <p className="text-[10px] text-cream-100/30 font-body uppercase tracking-wide mb-0.5">Location</p>
                  <p className="text-sm font-body text-cream-100/60 leading-snug">
                    Mumbai, Maharashtra<br />
                    <span className="text-xs text-cream-100/35">Online & Offline Batches</span>
                  </p>
                </div>
              </div>
            </address>
          </div>
        </div>

        <div className="gold-divider" />

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-cream-100/30">© {currentYear} Grow Well Trading Academy. All rights reserved.</p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {['Privacy Policy', 'Terms of Use', 'Disclaimer'].map((item) => (
              <a key={item} href="#" className="text-xs font-body text-cream-100/30 hover:text-gold-400 transition-colors">{item}</a>
            ))}
          </div>
          <p className="text-xs font-body text-cream-100/20 text-center">
            Trading involves risk. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;