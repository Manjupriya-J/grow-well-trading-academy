// ─── CTA Section ────────────────────────────────────────────────────────────
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, TrendingUp, Sparkles } from 'lucide-react';

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden bg-charcoal-800"
      aria-label="Call to action - Start your trading journey"
    >
      {/* Decorative backgrounds */}
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute inset-0 bg-gradient-to-br from-forest-900/60 to-charcoal-900/40" />
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-gold-500/6 blur-[120px]" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-forest-800/40 blur-[100px]" />
      <div className="pattern-bg absolute inset-0 opacity-20" />

      {/* Animated rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="w-[600px] h-[600px] rounded-full border border-gold-500/20"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
          className="absolute inset-0 w-[600px] h-[600px] rounded-full border border-gold-500/10"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex justify-center mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold-500/20 text-gold-400 text-xs font-body font-600 tracking-widest uppercase">
            <Sparkles className="w-3 h-3" />
            Limited Seats Available
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display font-800 text-4xl md:text-5xl lg:text-6xl text-cream-50 mb-6 leading-[1.1]"
        >
          Start Your{' '}
          <span className="text-gold-gradient">Trading Journey</span>{' '}
          Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-body text-lg text-cream-100/55 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Stop watching the market from the sidelines. Join 1,500+ traders who
          transformed their financial lives with Grow Well Trading Academy&apos;s
          proven mentorship programs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gold-gradient text-charcoal-900 font-body font-700 text-base shadow-gold-lg hover:shadow-gold hover:scale-105 active:scale-95 transition-all duration-300"
            aria-label="Book your free consultation today"
          >
            <TrendingUp className="w-5 h-5" />
            Book Free Consultation
          </Link>
          <Link
            to="/courses"
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl glass border border-gold-500/25 text-cream-50 font-body font-600 text-base hover:border-gold-500/50 hover:bg-gold-500/5 transition-all duration-300"
            aria-label="Browse all trading courses"
          >
            Browse Courses
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>
        </motion.div>

        {/* Micro trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex items-center justify-center gap-6 mt-8 flex-wrap"
        >
          {[
            '✓ Free first consultation',
            '✓ No hidden charges',
            '✓ Learn at your pace',
          ].map((trust) => (
            <span key={trust} className="text-sm font-body text-cream-100/35">
              {trust}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;