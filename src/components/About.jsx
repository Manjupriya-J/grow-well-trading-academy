// ─── About Section ──────────────────────────────────────────────────────────
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2, Lightbulb, Target, Heart } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Practical-First Learning',
    description:
      'Every concept is tied to real market scenarios. We skip theory overload and focus on what actually works in live trading.',
  },
  {
    icon: Heart,
    title: 'Personalized Mentorship',
    description:
      'Small batch sizes ensure every student receives individual attention, trade reviews, and tailored feedback from our mentors.',
  },
  {
    icon: Lightbulb,
    title: 'Lifetime Guidance',
    description:
      "Your learning doesn't end with the course. Our alumni community and mentor access programs ensure continuous growth.",
  },
];

const credentials = [
  'Live Market Training Sessions',
  '1:1 Mentorship Support',
  'Real-Time Trading Strategies',
  'Lifetime Community Access',
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 lg:py-32 bg-charcoal-900 overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background accents */}
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute bottom-0 left-0 right-0 gold-divider" />
      <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-forest-800/20 blur-[100px]" />
      <div className="pattern-bg absolute inset-0 opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-xs font-body font-600 tracking-widest uppercase text-gold-400 mb-4">
            Our Story
          </span>

          <h2
            id="about-heading"
            className="font-display font-700 text-3xl md:text-4xl lg:text-5xl text-cream-50 mb-5"
          >
            About{' '}
            <span className="text-gold-gradient">Grow Well</span>{' '}
            Trading Academy
          </h2>

          <div className="w-16 h-0.5 bg-gold-gradient mx-auto rounded-full mb-6" />
          

          <p className="max-w-2xl mx-auto text-cream-100/55 font-body text-base md:text-lg leading-relaxed">
            Born from a shared passion for financial freedom, Grow Well Trading Academy
            was founded by professional traders who wanted to democratize expert
            market knowledge for everyday people.
          </p>
        </motion.div>

        {/* ── Main Grid ── */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center mb-20">

          {/* ── Founders ── */}
          {/* ── Trading Visual Section ── */}
<motion.div
  initial={{ opacity: 0, x: -40 }}
  animate={isInView ? { opacity: 1, x: 0 } : {}}
  transition={{ duration: 0.7, delay: 0.2 }}
  className="relative"
>
  <div className="grid grid-cols-2 gap-4">

    {/* Trading Image 1 */}
    <div className="glass rounded-3xl overflow-hidden border border-gold-500/20 shadow-2xl bg-white/[0.03] backdrop-blur-xl">
      <img
        src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop"
        alt="Trading charts"
       className="
w-full h-80
object-cover
brightness-90
contrast-110
hover:scale-105
transition duration-700
"
      />

      <div className="p-4 border-t border-gold-500/10">
        <p className="font-display font-600 text-cream-50 text-sm">
          Live Market Analysis
        </p>

        <p className="text-cream-100/45 text-xs font-body mt-2 leading-relaxed">
          Learn real-time trading strategies with practical chart analysis
          and market psychology sessions.
        </p>
      </div>
    </div>

    {/* Trading Image 2 */}
    <div className="glass rounded-3xl overflow-hidden border border-gold-500/20 shadow-2xl bg-white/[0.03] backdrop-blur-xl">
      <img
  src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop"
  alt="Trading mentorship"
className="
w-full h-80
object-cover
brightness-90
contrast-110
hover:scale-105
transition duration-700
"
/>

      <div className="p-4 border-t border-gold-500/10">
        <p className="font-display font-600 text-cream-50 text-sm">
          Mentorship & Growth
        </p>

        <p className="text-cream-100/45 text-xs font-body mt-2 leading-relaxed">
          Personalized mentorship designed to help students become confident,
          disciplined, and consistent traders.
        </p>
      </div>
    </div>
  </div>

  {/* Floating Quote Card */}
  <motion.div
    animate={{ y: [0, -6, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    className="absolute -bottom-6 -right-4 glass rounded-2xl p-4 border border-gold-500/20 shadow-gold max-w-[220px]"
  >
    <p className="text-xs font-display italic text-cream-100/70">
      “We don’t just teach trading. We build disciplined traders.”
    </p>

    <p className="text-xs text-gold-400/60 font-body mt-2">
      — Grow Well Academy
    </p>
  </motion.div>
</motion.div>

          {/* ── Content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6"
          >
            <motion.div variants={itemVariants}>
              <h3 className="font-display font-700 text-2xl md:text-3xl text-cream-50 mb-4">
                Two Traders. One Mission.{' '}
                <span className="text-gold-gradient">Your Success.</span>
              </h3>

              <p className="font-body text-cream-100/55 leading-relaxed">
                Grow Well Trading Academy is built on a simple belief: financial
                education should be practical, accessible, and mentored — not just
                pre-recorded videos.
              </p>
            </motion.div>

            <motion.ul variants={itemVariants} className="flex flex-col gap-3">
              {credentials.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-cream-100/65"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-400" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;