// ─── Why Choose Us Section ──────────────────────────────────────────────────
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Video, BarChart2, BookOpen, Users, Infinity, GraduationCap, Shield, Zap,
} from 'lucide-react';

const features = [
  {
    icon: Video,
    title: 'Live Mentorship Sessions',
    description: 'Real-time trading sessions with mentors watching, analyzing, and teaching live market movements. Not pre-recorded. Not scripted.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BarChart2,
    title: 'Real Market Strategies',
    description: 'Every strategy taught is one our mentors actively use. No theoretical fluff — only battle-tested, proven methods that work in current markets.',
    color: 'from-gold-500 to-amber-500',
  },
  {
    icon: BookOpen,
    title: 'Practical Learning',
    description: 'Hands-on paper trading, live market exercises, and trade analysis assignments ensure skills are deeply ingrained, not just memorized.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Join an active community of 1,500+ traders. Share ideas, get second opinions, and stay motivated with people who understand your journey.',
    color: 'from-purple-500 to-violet-500',
  },
  {
    icon: Infinity,
    title: 'Lifetime Guidance',
    description: 'Course completion is just the beginning. Our alumni get access to monthly webinars, market updates, and ongoing mentor support forever.',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: GraduationCap,
    title: 'Expert Trainers',
    description: 'Learn from active traders, not retired ones. Both founders trade daily with real capital, giving you insights only a working professional can offer.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Shield,
    title: 'Risk Management First',
    description: 'We teach capital preservation before profit-making. Sustainable trading careers are built on disciplined risk management, and we ensure you master it.',
    color: 'from-slate-400 to-slate-600',
  },
  {
    icon: Zap,
    title: 'Fast-Track Results',
    description: 'Structured curriculum designed to get you to profitable trading in the shortest time possible. Students often make back their course fee within months.',
    color: 'from-yellow-500 to-orange-500',
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative py-24 lg:py-32 bg-charcoal-900 overflow-hidden"
      aria-labelledby="why-us-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 pattern-bg opacity-15" />
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-gold-500/3 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-body font-600 tracking-widest uppercase text-gold-400 mb-4">
            Our Advantage
          </span>
          <h2 id="why-us-heading" className="font-display font-700 text-3xl md:text-4xl lg:text-5xl text-cream-50 mb-5">
            Why{' '}
            <span className="text-gold-gradient">Grow Well</span>{' '}
            Stands Apart
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto rounded-full mb-6" />
          <p className="max-w-2xl mx-auto text-cream-100/55 font-body text-base md:text-lg">
            In a market flooded with trading courses, here&apos;s what makes
            Grow Well the choice of serious traders.
          </p>
        </motion.div>

        {/* ── Features Grid ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group glass rounded-2xl p-6 border border-white/5 hover:border-gold-500/20 card-hover"
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                aria-hidden="true"
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="font-display font-600 text-base text-cream-50 mb-2 leading-snug">
                {feature.title}
              </h3>
              <p className="font-body text-xs text-cream-100/45 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover bottom accent */}
              <div className={`mt-4 h-0.5 rounded-full bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-60 transition-opacity duration-300 w-0 group-hover:w-full`}
                style={{ transition: 'width 0.4s ease, opacity 0.3s ease' }}
              />
            </motion.div>
          ))}
        </div>

        {/* ── Trust Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 glass rounded-2xl p-8 border border-gold-500/15 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-display font-700 text-2xl text-cream-50 mb-2">
              Ready to Trade with <span className="text-gold-gradient">Confidence?</span>
            </h3>
            <p className="text-cream-100/50 font-body text-sm">
              Join 1,500+ students who chose the right mentor from day one.
            </p>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <a
              href="/courses"
              className="px-6 py-3 rounded-xl border border-gold-500/30 text-cream-50 font-body font-500 text-sm hover:border-gold-500/60 hover:bg-gold-500/5 transition-all duration-300"
            >
              View Courses
            </a>
            <a
              href="/contact"
              className="px-6 py-3 rounded-xl bg-gold-gradient text-charcoal-900 font-body font-600 text-sm shadow-gold hover:shadow-gold-lg hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Book Free Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;