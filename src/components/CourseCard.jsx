// ─── Updated CourseCard Component ───────────────────────────────────────────

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Clock,
  BarChart2,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const CourseCard = ({ course, index = 0 }) => {
  const {
    title,
    subtitle,
    badge,
    price,
    duration,
    level,
    description,
    features,
    popular,
    icon,
  } = course;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="
        relative
        group
        glass
        rounded-3xl
        overflow-hidden
        border
        border-gold-500/15
        bg-white/[0.03]
        backdrop-blur-2xl
        shadow-2xl
        transition-all
        duration-500
        card-hover
        hover:border-gold-400/40
        hover:shadow-[0_0_40px_rgba(212,160,23,0.15)]
      "
      aria-label={`${title} course - ${subtitle}`}
    >

      {/* Premium Top Glow */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-500 opacity-80" />

      {/* Popular Badge */}
      {popular && (
        <div className="absolute top-4 right-4 z-20">
          <div
            className="
              px-3 py-1
              rounded-full
              text-[10px]
              font-bold
              tracking-widest
              uppercase
              bg-gradient-to-r
              from-gold-400
              to-yellow-300
              text-black
              shadow-lg
              shadow-gold-500/20
              border
              border-white/10
              backdrop-blur-md
            "
          >
            Most Popular
          </div>
        </div>
      )}

      <div className="p-6 flex flex-col h-full">

        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>

            {!popular && (
              <span
                className="
                  inline-block
                  text-[10px]
                  font-body
                  font-700
                  tracking-wider
                  uppercase
                  px-3 py-1
                  rounded-full
                  bg-gradient-to-r
                  from-gold-500/20
                  to-gold-300/10
                  text-gold-300
                  border border-gold-500/20
                  mb-3
                "
              >
                {badge}
              </span>
            )}

            <div className="flex items-center gap-3">
              <span className="text-3xl" aria-hidden="true">
                {icon}
              </span>

              <div>
                <h3 className="font-display font-700 text-xl text-cream-50 leading-tight">
                  {title}
                </h3>

                <p className="text-xs text-gold-300/70 font-body">
                  {subtitle}
                </p>
              </div>
            </div>
          </div>

          <div className="text-right">
            <p className="font-display font-700 text-2xl text-gold-gradient">
              {price}
            </p>

            <p className="text-xs text-cream-100/40 font-body">
              one-time
            </p>
          </div>
        </div>

        {/* Meta Chips */}
        <div className="flex items-center gap-2 mb-5 flex-wrap">

          <span
            className="
              flex items-center gap-1.5
              text-xs
              font-body
              text-cream-100/60
              glass
              px-3 py-1.5
              rounded-full
              border border-white/5
            "
          >
            <Clock className="w-3 h-3 text-gold-400/70" />
            {duration}
          </span>

          <span
            className="
              flex items-center gap-1.5
              text-xs
              font-body
              text-cream-100/60
              glass
              px-3 py-1.5
              rounded-full
              border border-white/5
            "
          >
            <BarChart2 className="w-3 h-3 text-gold-400/70" />
            {level}
          </span>
        </div>

        {/* Description */}
        <p className="font-body text-sm text-cream-100/60 leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        {/* Features */}
        <ul
          className="flex flex-col gap-2.5 mb-7"
          role="list"
          aria-label="Course features"
        >
          {features.slice(0, 5).map((feature) => (
            <li
              key={feature}
              className="
                flex items-start gap-2.5
                text-xs
                font-body
                text-cream-100/70
              "
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-gold-400/80 flex-shrink-0 mt-0.5" />
              {feature}
            </li>
          ))}

          {features.length > 5 && (
            <li className="text-xs font-body text-gold-400/60 pl-6">
              +{features.length - 5} more features
            </li>
          )}
        </ul>

        {/* CTA */}
        <Link
          to="/contact"
          className="
            flex items-center justify-center gap-2
            w-full py-3.5
            rounded-2xl
            font-body font-700
            text-sm
            transition-all duration-300
            group-hover:gap-3

            bg-gradient-to-r
            from-gold-400
            via-yellow-300
            to-gold-500

            text-black

            shadow-lg
            shadow-gold-500/20

            hover:shadow-gold-500/40
            hover:scale-[1.03]

            active:scale-95
          "
          aria-label={`Enroll in ${title} course`}
        >
          Enroll Now

          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
};

export default CourseCard;