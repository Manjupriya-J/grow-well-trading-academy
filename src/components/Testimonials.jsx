// ─── Testimonials Section ───────────────────────────────────────────────────
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`} role="img">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${i < rating ? 'text-gold-400 fill-gold-400' : 'text-cream-100/20'}`}
      />
    ))}
  </div>
);

const TestimonialCard = ({ testimonial }) => (
  <article
    className="glass rounded-2xl p-6 border border-white/5 hover:border-gold-500/20 transition-all duration-300 h-full flex flex-col"
    aria-label={`Testimonial from ${testimonial.name}`}
  >
    {/* Quote icon */}
    <div className="mb-4">
      <Quote className="w-8 h-8 text-gold-500/25 fill-gold-500/15" aria-hidden="true" />
    </div>

    {/* Rating */}
    <StarRating rating={testimonial.rating} />

    {/* Text */}
    <blockquote className="font-body text-sm text-cream-100/60 leading-relaxed mt-4 mb-6 flex-grow">
      &ldquo;{testimonial.text}&rdquo;
    </blockquote>

    {/* Returns badge */}
    <div className="mb-4">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-body font-600 text-emerald-400 glass px-3 py-1 rounded-full border border-emerald-500/20">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        {testimonial.returns}
      </span>
    </div>

    {/* Author */}
    <footer className="flex items-center gap-3 pt-4 border-t border-white/5">
      <div
        className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center flex-shrink-0`}
        aria-hidden="true"
      >
        <span className="text-white text-sm font-display font-700">{testimonial.avatar}</span>
      </div>
      <div>
        <p className="font-display font-600 text-sm text-cream-50">{testimonial.name}</p>
        <p className="text-xs text-cream-100/40 font-body">{testimonial.role}</p>
        <p className="text-xs text-gold-400/50 font-body mt-0.5">{testimonial.course}</p>
      </div>
    </footer>
  </article>
);

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-24 lg:py-32 bg-charcoal-800 overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Backgrounds */}
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute -left-40 bottom-1/4 w-80 h-80 rounded-full bg-gold-500/4 blur-[100px]" />
      <div className="pattern-bg absolute inset-0 opacity-15" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-body font-600 tracking-widest uppercase text-gold-400 mb-4">
            Student Stories
          </span>
          <h2 id="testimonials-heading" className="font-display font-700 text-3xl md:text-4xl lg:text-5xl text-cream-50 mb-5">
            What Our <span className="text-gold-gradient">Traders Say</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto rounded-full mb-6" />
          <p className="max-w-xl mx-auto text-cream-100/55 font-body">
            Real results from real students. No paid actors, no fake reviews —
            just genuine stories from our growing community.
          </p>
        </motion.div>

        {/* ── Swiper Carousel ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            loop
            className="pb-12"
            aria-label="Student testimonials carousel"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id} className="h-auto">
                <TestimonialCard testimonial={t} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

      
      </div>
    </section>
  );
};

export default Testimonials;