// ─── Courses Page ────────────────────────────────────────────────────────────
import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import CourseCard from '../components/CourseCard';
import { buyingCourses, sellingCourse } from '../data/courses';
import { TrendingUp, TrendingDown, CheckCircle2 } from 'lucide-react';

const CTASection = lazy(() => import('../components/CTASection'));

const comparisonFeatures = [
  { feature: 'Live Mentor Sessions', basic: true, basicPro: true, advanced: true, advancedPro: true },
  { feature: 'Community Access', basic: true, basicPro: true, advanced: true, advancedPro: true },
  { feature: 'Lifetime Materials', basic: true, basicPro: true, advanced: true, advancedPro: true },
  { feature: 'Technical Indicators', basic: false, basicPro: true, advanced: true, advancedPro: true },
  { feature: '1-on-1 Feedback', basic: false, basicPro: true, advanced: true, advancedPro: true },
  { feature: 'Options Basics', basic: false, basicPro: false, advanced: true, advancedPro: true },
  { feature: 'Portfolio Strategy', basic: false, basicPro: false, advanced: true, advancedPro: true },
  { feature: 'Algo Concepts', basic: false, basicPro: false, advanced: false, advancedPro: true },
  { feature: 'Unlimited Mentor Access', basic: false, basicPro: false, advanced: false, advancedPro: true },
  { feature: 'Monthly Webinars (1yr)', basic: false, basicPro: false, advanced: false, advancedPro: true },
];

const CoursesPage = () => (
  <>
    <SEO
      title="Trading Courses | Grow Well Trading Academy"
      description="Explore our complete range of trading courses — Basic, Basic Pro, Advanced, Advanced Pro buying courses and the flagship Selling Mastery Program."
      url="https://growwelltradingacademy.com/courses"
    />

    {/* Page Hero */}
    <section className="relative pt-32 pb-20 bg-hero-gradient overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-20" />
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full bg-gold-500/5 blur-[120px]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block text-xs font-body font-600 tracking-widest uppercase text-gold-400 mb-4">
          All Programs
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-display font-800 text-4xl md:text-5xl lg:text-6xl text-cream-50 mb-5 leading-tight"
        >
          Our Trading <span className="text-gold-gradient">Courses</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto font-body text-cream-100/55 text-lg"
        >
          From your first trade to institutional-level strategies — a structured program for every stage of your journey.
        </motion.p>
      </div>
    </section>

    {/* Buying Courses */}
    <section className="relative py-20 bg-charcoal-900 overflow-hidden" aria-labelledby="buying-heading">
      <div className="absolute inset-0 pattern-bg opacity-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 id="buying-heading" className="font-display font-700 text-2xl text-cream-50">Buying Courses</h2>
              <p className="text-xs text-cream-100/40 font-body">Learn to profit from rising markets</p>
            </div>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-emerald-500/30 to-transparent" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {buyingCourses.map((course, i) => <CourseCard key={course.id} course={course} index={i} />)}
        </div>
      </div>
    </section>

    {/* Selling Course */}
    <section className="relative py-20 bg-charcoal-800 overflow-hidden" aria-labelledby="selling-heading">
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute inset-0 pattern-bg opacity-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/25 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <h2 id="selling-heading" className="font-display font-700 text-2xl text-cream-50">Selling Mastery Program</h2>
              <p className="text-xs text-cream-100/40 font-body">Flagship course — profit in ALL market conditions</p>
            </div>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-rose-500/30 to-transparent" />
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative glass rounded-2xl overflow-hidden border border-rose-500/25 shadow-card"
        >
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-500 via-red-400 to-rose-600" />
          <div className="p-8 grid md:grid-cols-[1fr_auto] gap-8 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{sellingCourse.icon}</span>
                <div>
                  <span className="inline-block text-[10px] font-body font-600 tracking-wider uppercase px-3 py-1 rounded-full bg-gradient-to-r from-rose-500 to-red-600 text-white mb-1">{sellingCourse.badge}</span>
                  <h3 className="font-display font-700 text-3xl text-cream-50">{sellingCourse.title} <span className="text-rose-400/80 text-xl">Program</span></h3>
                </div>
              </div>
              <p className="font-body text-cream-100/55 leading-relaxed mb-6 max-w-2xl">{sellingCourse.description}</p>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {sellingCourse.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm font-body text-cream-100/60">
                    <CheckCircle2 className="w-4 h-4 text-rose-400/70 flex-shrink-0 mt-0.5" />{f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-center gap-4 min-w-[180px]">
              <div className="text-center">
                <p className="text-4xl font-display font-700 text-gold-gradient">{sellingCourse.price}</p>
                <p className="text-xs text-cream-100/40 font-body mt-1">one-time payment</p>
                <div className="flex gap-2 justify-center mt-2 flex-wrap">
                  <span className="text-xs glass px-2 py-1 rounded border border-white/5 text-cream-100/50 font-body">{sellingCourse.duration}</span>
                  <span className="text-xs glass px-2 py-1 rounded border border-white/5 text-cream-100/50 font-body">{sellingCourse.level}</span>
                </div>
              </div>
              <Link to="/contact" className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 text-white font-body font-600 shadow-lg hover:scale-105 active:scale-95 transition-all duration-300">
                Enroll Now
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Comparison Table */}
    <section className="relative py-20 bg-charcoal-900 overflow-hidden" aria-labelledby="comparison-heading">
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute inset-0 pattern-bg opacity-10" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 id="comparison-heading" className="font-display font-700 text-3xl text-cream-50 mb-2">Course <span className="text-gold-gradient">Comparison</span></h2>
          <p className="text-cream-100/45 font-body text-sm">See what's included at each level</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full" aria-label="Course features comparison">
            <thead>
              <tr className="border-b border-gold-500/15">
                <th className="text-left py-4 pr-4 font-body text-xs text-cream-100/40 uppercase tracking-wide font-600 w-1/3">Feature</th>
                {['Basic', 'Basic Pro', 'Advanced', 'Adv. Pro'].map((h) => (
                  <th key={h} className="text-center py-4 px-2 font-display font-600 text-sm text-cream-50">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((row, i) => (
                <motion.tr key={row.feature} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="border-b border-white/4 hover:bg-white/2 transition-colors"
                >
                  <td className="py-3.5 pr-4 font-body text-sm text-cream-100/60">{row.feature}</td>
                  {[row.basic, row.basicPro, row.advanced, row.advancedPro].map((val, j) => (
                    <td key={j} className="text-center py-3.5 px-2">
                      {val
                        ? <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/15"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /></span>
                        : <span className="inline-block w-4 h-0.5 bg-cream-100/15 rounded mx-auto" />
                      }
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 text-center">
          <p className="text-cream-100/35 text-sm font-body">
            Need help choosing?{' '}
            <Link to="/contact" className="text-gold-400 hover:text-gold-300 underline underline-offset-2 transition-colors">Book a free consultation</Link>
          </p>
        </div>
      </div>
    </section>

    <Suspense fallback={null}><CTASection /></Suspense>
  </>
);

export default CoursesPage;