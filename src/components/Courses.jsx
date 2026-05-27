// ─── Courses Section ────────────────────────────────────────────────────────
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { buyingCourses, sellingCourse } from '../data/courses';
import CourseCard from './CourseCard';

const Courses = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="courses"
      ref={ref}
      className="relative py-24 lg:py-32 bg-charcoal-800 overflow-hidden"
      aria-labelledby="courses-heading"
    >
      {/* Decorative backgrounds */}
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute -right-40 top-1/4 w-96 h-96 rounded-full bg-gold-500/3 blur-[120px]" />
      <div className="pattern-bg absolute inset-0 opacity-15" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-body font-600 tracking-widest uppercase text-gold-400 mb-4">
            Our Programs
          </span>
          <h2 id="courses-heading" className="font-display font-700 text-3xl md:text-4xl lg:text-5xl text-cream-50 mb-5">
            Choose Your{' '}
            <span className="text-gold-gradient">Trading Path</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto rounded-full mb-6" />
          <p className="max-w-2xl mx-auto text-cream-100/55 font-body text-base md:text-lg leading-relaxed">
            Structured courses designed for every level — from complete beginners to
            experienced traders looking to refine advanced strategies.
          </p>
        </motion.div>

        {/* ── Buying Courses Category ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          {/* Category header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-display font-700 text-xl text-cream-50">
                  Buying Courses
                </h3>
                <p className="text-xs text-cream-100/40 font-body">
                  Learn to identify and capture upside opportunities in the market
                </p>
              </div>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-emerald-500/30 to-transparent" />
            <span className="glass rounded-full px-3 py-1 text-xs font-body text-emerald-400/80 border border-emerald-500/20 flex-shrink-0">
              4 Programs
            </span>
          </div>

          {/* Buying courses grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {buyingCourses.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </motion.div>

        {/* ── Selling Course Category ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Category header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/25 flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <h3 className="font-display font-700 text-xl text-cream-50">
                  Selling Course
                </h3>
                <p className="text-xs text-cream-100/40 font-body">
                  Master the art of shorting & profiting in all market conditions
                </p>
              </div>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-rose-500/30 to-transparent" />
            <span className="glass rounded-full px-3 py-1 text-xs font-body text-rose-400/80 border border-rose-500/20 flex-shrink-0">
              Flagship
            </span>
          </div>

          {/* Selling course – wider card layout */}
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative glass rounded-2xl overflow-hidden border border-rose-500/25 shadow-card"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-500 via-red-400 to-rose-600" />

              <div className="p-8 grid sm:grid-cols-[1fr_auto] gap-8 items-start">
                {/* Left content */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl" aria-hidden="true">{sellingCourse.icon}</span>
                    <div>
                      <span className="inline-block text-[10px] font-body font-600 tracking-wider uppercase px-2.5 py-1 rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-white mb-1">
                        {sellingCourse.badge}
                      </span>
                      <h3 className="font-display font-700 text-2xl text-cream-50">
                        {sellingCourse.title}{' '}
                        <span className="text-rose-400/80 text-lg">Program</span>
                      </h3>
                    </div>
                  </div>

                  <p className="font-body text-cream-100/55 leading-relaxed mb-6 max-w-xl">
                    {sellingCourse.description}
                  </p>

                  {/* Features in two columns */}
                  <ul className="grid sm:grid-cols-2 gap-2" role="list">
                    {sellingCourse.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs font-body text-cream-100/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400/60 mt-1.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: price + cta */}
                <div className="flex flex-col items-center gap-4 min-w-[160px]">
                  <div className="text-center">
                    <p className="text-3xl font-display font-700 text-gold-gradient">
                      {sellingCourse.price}
                    </p>
                    <p className="text-xs text-cream-100/40 font-body mt-1">one-time payment</p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <span className="text-xs glass px-2 py-1 rounded border border-white/5 text-cream-100/50 font-body">
                        {sellingCourse.duration}
                      </span>
                      <span className="text-xs glass px-2 py-1 rounded border border-white/5 text-cream-100/50 font-body">
                        {sellingCourse.level}
                      </span>
                    </div>
                  </div>
                  <a
                    href="/contact"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 text-white font-body font-600 text-sm shadow-lg hover:shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
                    aria-label="Enroll in Selling Mastery Program"
                  >
                    Enroll Now
                  </a>
                  <p className="text-[10px] text-cream-100/30 text-center font-body">
                    Includes lifetime access
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ── Comparison note ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="text-cream-100/35 text-sm font-body">
            Not sure which course to pick?{' '}
            <a
              href="/contact"
              className="text-gold-400 hover:text-gold-300 underline underline-offset-2 transition-colors"
            >
              Book a free consultation
            </a>{' '}
            and we&apos;ll guide you to the right program.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Courses;