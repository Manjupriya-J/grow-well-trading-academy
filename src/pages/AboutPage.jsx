import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import About from '../components/About';
import { Award, BookOpen, TrendingUp, Users, Star, CheckCircle2 } from 'lucide-react';

const CTASection = lazy(() => import('../components/CTASection'));

const mentorProfiles = [
  {
    initials: 'RS',
    name: 'Rahul Sharma',
    title: 'Founder & Lead Trading Mentor',
    specialization: 'Equity & Futures Trading',
    experience: '7+ Years',
    bio: 'Rahul has been trading NSE and BSE markets professionally since 2017. Specializing in equity and futures strategies, he has developed a systematic approach to trading that focuses on risk management above all else. His teaching style breaks down complex strategies into simple, actionable frameworks that students can apply immediately.',
    credentials: [
      'NSE Certified Market Professional',
      'SEBI Registered Investment Advisor',
      'Trained 1,500+ students across India',
      'Specializes in F&O and Equity Delivery',
    ],
    stats: [{ label: 'Years Trading', value: '7+' }, { label: 'Students', value: '1500+' }, { label: 'Success Rate', value: '94%' }],
    color: 'from-forest-800 to-charcoal-900',
  },
  {
    initials: 'PS',
    name: 'Priya Sharma',
    title: 'Co-Founder & Options Trading Mentor',
    specialization: 'Options & Derivatives',
    experience: '6+ Years',
    bio: 'Priya is a derivatives specialist who has mastered both the buying and selling sides of the options market. Her unique perspective as a female trader in a male-dominated space brings invaluable diversity of thought to her teaching. She created the Selling Mastery Program that has helped hundreds of traders learn to profit in bear markets.',
    credentials: [
      'BSE Certified Market Professional',
      'Derivatives & Options Specialist',
      'Creator of the Selling Mastery Program',
      'Expert in Portfolio Hedging Strategies',
    ],
    stats: [{ label: 'Years Trading', value: '6+' }, { label: 'Options Trades', value: '5000+' }, { label: 'Courses Created', value: '5' }],
    color: 'from-forest-800/80 to-charcoal-900',
  },
];

const achievements = [
  { icon: Users, value: '1,500+', label: 'Students Trained', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { icon: TrendingUp, value: '94%', label: 'Profitability Rate', color: 'text-gold-400', bg: 'bg-gold-500/10' },
  { icon: Award, value: '7+', label: 'Years of Experience', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { icon: Star, value: '4.9/5', label: 'Student Rating', color: 'text-rose-400', bg: 'bg-rose-500/10' },
  { icon: BookOpen, value: '5', label: 'Courses Offered', color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { icon: Users, value: '₹2Cr+', label: 'Student Profits', color: 'text-teal-400', bg: 'bg-teal-500/10' },
];

const AboutPage = () => (
  <>
    <SEO
      title="About Us | Grow Well Trading Academy"
      description="Meet Rahul & Priya Sharma — the husband-wife trading mentor duo behind Grow Well Trading Academy. 7+ years of combined experience, 1500+ students trained."
      url="https://growwelltradingacademy.com/about"
    />

    {/* Page Hero */}
    <section className="relative pt-32 pb-20 bg-hero-gradient overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-20" />
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full bg-gold-500/5 blur-[120px]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block text-xs font-body font-600 tracking-widest uppercase text-gold-400 mb-4">
          Our Story
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-display font-800 text-4xl md:text-5xl lg:text-6xl text-cream-50 mb-5 leading-tight"
        >
          Meet Your <span className="text-gold-gradient">Mentors</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto font-body text-cream-100/55 text-lg"
        >
          A husband-wife team of full-time professional traders on a mission to democratize expert market knowledge across India.
        </motion.p>
      </div>
    </section>

    {/* Achievement Stats */}
    <section className="relative py-16 bg-charcoal-800 overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {achievements.map((a, i) => (
            <motion.div key={a.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-4 border border-white/5 text-center"
            >
              <div className={`w-10 h-10 rounded-xl ${a.bg} flex items-center justify-center mx-auto mb-3`}>
                <a.icon className={`w-5 h-5 ${a.color}`} />
              </div>
              <p className={`font-display font-700 text-xl ${a.color}`}>{a.value}</p>
              <p className="text-xs text-cream-100/40 font-body mt-1 leading-tight">{a.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Mentor Profiles */}
    <section className="relative py-20 bg-charcoal-900 overflow-hidden" aria-labelledby="mentors-heading">
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute inset-0 pattern-bg opacity-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 id="mentors-heading" className="font-display font-700 text-3xl text-cream-50 mb-2">
            The <span className="text-gold-gradient">Founders</span>
          </h2>
          <p className="text-cream-100/45 font-body">Two traders, one vision — your financial freedom</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {mentorProfiles.map((mentor, i) => (
            <motion.div key={mentor.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl overflow-hidden border border-gold-500/15 shadow-card"
            >
              <div className="grid sm:grid-cols-[180px_1fr]">
                {/* Photo placeholder */}
                <div className={`bg-gradient-to-b ${mentor.color} flex flex-col items-center justify-center p-6 min-h-[200px]`}>
                  <div className="w-20 h-20 rounded-full border-2 border-gold-500/40 bg-gold-500/10 flex items-center justify-center mb-3">
                    <span className="font-display text-3xl font-700 text-gold-400">{mentor.initials}</span>
                  </div>
                  <p className="text-xs text-cream-100/30 font-body text-center">Replace with photo</p>
                  <div className="mt-3 flex gap-2 flex-wrap justify-center">
                    {mentor.stats.map((s) => (
                      <div key={s.label} className="text-center">
                        <p className="font-display font-700 text-sm text-gold-gradient">{s.value}</p>
                        <p className="text-[9px] text-cream-100/35 font-body">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <span className="inline-block text-[10px] font-body font-600 tracking-wider uppercase px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/20 mb-3">
                    {mentor.specialization}
                  </span>
                  <h3 className="font-display font-700 text-xl text-cream-50 mb-0.5">{mentor.name}</h3>
                  <p className="text-xs text-gold-400/70 font-body mb-3">{mentor.title}</p>
                  <p className="font-body text-xs text-cream-100/50 leading-relaxed mb-4">{mentor.bio}</p>
                  <ul className="flex flex-col gap-1.5">
                    {mentor.credentials.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-xs font-body text-cream-100/55">
                        <CheckCircle2 className="w-3 h-3 text-gold-400/60 flex-shrink-0 mt-0.5" />{c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Academy Story section (reuse About component) */}
    <About />

    {/* Mission statement */}
    <section className="relative py-16 bg-charcoal-800 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute inset-0 pattern-bg opacity-10" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.blockquote initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="font-display italic text-2xl md:text-3xl text-cream-50/80 leading-relaxed mb-6"
        >
          &ldquo;We built Grow Well because we wished someone had taught us this way when we were starting out. Now, that someone is us.&rdquo;
        </motion.blockquote>
        <p className="text-gold-400/70 font-body">— Rahul & Priya Sharma, Founders</p>
        <div className="mt-8">
          <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gold-gradient text-charcoal-900 font-body font-600 shadow-gold hover:shadow-gold-lg hover:scale-105 active:scale-95 transition-all duration-300">
            Start Learning With Us
          </Link>
        </div>
      </div>
    </section>

    <Suspense fallback={null}><CTASection /></Suspense>
  </>
);

export default AboutPage;
