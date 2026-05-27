import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Play,
  ArrowRight,
  TrendingUp,
  Users,
  Award,
  Clock,
} from 'lucide-react';

import founder1 from '../assets/founder1.png';
import founder2 from '../assets/founder2.png';

// ── Counter Hook ──
const useCounter = (target, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * target));

      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
};

// ── Stats ──
const StatItem = ({
  icon: Icon,
  value,
  suffix,
  label,
  delay,
  started,
}) => {
  const count = useCounter(value, 2200, started);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay + 1.2, duration: 0.6 }}
      className="flex flex-col items-center text-center px-4 py-3 glass rounded-2xl"
    >
      <div className="w-10 h-10 rounded-xl bg-gold-500/15 flex items-center justify-center mb-2">
        <Icon className="w-5 h-5 text-gold-400" />
      </div>

      <div className="text-2xl md:text-3xl font-bold text-gold-gradient">
        {count}
        {suffix}
      </div>

      <div className="text-xs text-cream-100/50 mt-1">
        {label}
      </div>
    </motion.div>
  );
};

const Hero = () => {
  const heroRef = useRef(null);

  const [statsStarted, setStatsStarted] = useState(false);

  const { scrollY } = useScroll();
const bgY = useTransform(scrollY, [0, 600], [0, 120]);

const textY = useTransform(scrollY, [0, 500], [0, 40]);

// Prevent hero disappearing on mobile
const opacityOut = useTransform(scrollY, [0, 1000], [1, 1]);

  useEffect(() => {
    const timer = setTimeout(() => setStatsStarted(true), 800);

    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      icon: Users,
      value: 100,
      suffix: '+',
      label: 'Live sessions',
      delay: 0,
    },
    {
      icon: TrendingUp,
      value: 85,
      suffix: '%',
      label: 'Success Rate',
      delay: 0.1,
    },
    {
      icon: Clock,
      value: 4,
      suffix: '+',
      label: 'Years Experience',
      delay: 0.2,
    },
    {
      icon: Award,
      value: 5,
      suffix: '★',
      label: 'Average Rating',
      delay: 0.3,
    },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-hero-gradient"
    >
      {/* Background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0 pattern-bg opacity-30" />

        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-gold-500/5 blur-[120px]" />

        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-forest-800/60 blur-[100px]" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: opacityOut }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="flex flex-col gap-6 text-center lg:text-left">

            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold-500/20 text-gold-400 text-xs tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                India&apos;s Premium Trading Academy
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight text-cream-50"
            >
              Master the{' '}
              <span className="text-gold-gradient">
                Art of Trading
              </span>{' '}
              with Experts
            </motion.h1>

            <p className="text-base md:text-lg text-cream-100/60 max-w-xl">
              Learn proven buying & selling strategies from experienced mentors
              who trade live markets every day.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

              <Link
                to="/courses"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gold-gradient text-black font-semibold hover:scale-105 transition"
              >
                Explore Courses
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl glass border border-gold-500/25 text-white hover:border-gold-500/50 transition"
              >
                <Play className="w-4 h-4 text-gold-400" />
                Book a Slot
              </Link>
            </div>
          </div>

          {/* Right Founder Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="relative flex justify-center items-center"
          >
            <div className="flex flex-row flex-wrap justify-center items-end gap-5 sm:gap-8">

              {/* Founder 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="flex flex-col items-center"
              >
                <div className="relative">

                  <div className="
                    relative overflow-hidden rounded-3xl
                    w-[150px] h-[220px]
                    sm:w-[200px] sm:h-[280px]
                    md:w-[230px] md:h-[330px]
                    border border-gold-500/20
                    shadow-2xl
                  ">
                    <img
                      src={founder1}
                      alt="Founder"
                      className="w-full h-full object-cover object-top"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </div>

                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-yellow-400" />
                </div>

                <div className="mt-4 px-4 py-2 rounded-2xl glass border border-gold-500/20 text-center">
                  <p className="text-white font-semibold">
                    Ramesh
                  </p>

                  <p className="text-xs text-gold-400">
                    Founder & Lead Mentor
                  </p>
                </div>
              </motion.div>

              {/* Founder 2 */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="flex flex-col items-center"
              >
                <div className="relative">

                  <div className="
                    relative overflow-hidden rounded-3xl
                    w-[160px] h-[240px]
                    sm:w-[220px] sm:h-[320px]
                    md:w-[250px] md:h-[370px]
                    border border-gold-500/20
                    shadow-2xl
                  ">
                    <img
                      src={founder2}
                      alt="Founder"
                      className="w-full h-full object-cover object-top"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </div>

                  <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-yellow-400" />
                </div>

                <div className="mt-4 px-4 py-2 rounded-2xl glass border border-gold-500/20 text-center">
                  <p className="text-white font-semibold">
                    Maheswari
                  </p>

                  <p className="text-xs text-gold-400">
                    Co-Founder & Lead Mentor
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <StatItem
              key={stat.label}
              {...stat}
              started={statsStarted}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-charcoal-900 to-transparent" />
    </section>
  );
};

export default Hero;