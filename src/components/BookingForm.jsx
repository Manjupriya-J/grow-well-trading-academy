// ─── Booking Form Component ─────────────────────────────────────────────────
import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useForm } from 'react-hook-form';
import {
  User, Phone, Mail, BookOpen, Clock, MessageSquare, Send, CheckCircle2,
} from 'lucide-react';

const courseOptions = [
  'Basic (Buying)',
  'Basic Pro (Buying)',
  'Advanced (Buying)',
  'Advanced Pro (Buying)',
  'Selling Mastery Program',
  'Not Sure – Need Guidance',
];

const timingOptions = [
  'Morning (9 AM – 12 PM)',
  'Afternoon (12 PM – 4 PM)',
  'Evening (5 PM – 8 PM)',
  'Weekend Morning',
  'Weekend Afternoon',
];

const InputField = ({ label, icon: Icon, error, children, id }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-xs font-body font-600 text-cream-100/60 tracking-wide uppercase">
      {label}
    </label>
    <div className={`relative flex items-center glass rounded-xl border transition-all duration-300 ${
      error ? 'border-rose-500/60' : 'border-white/8 focus-within:border-gold-500/50 focus-within:shadow-[0_0_0_3px_rgba(212,160,23,0.1)]'
    }`}>
      {Icon && (
        <div className="pl-4 pr-2 text-gold-400/50" aria-hidden="true">
          <Icon className="w-4 h-4" />
        </div>
      )}
      {children}
    </div>
    {error && (
      <p className="text-xs text-rose-400 font-body flex items-center gap-1" role="alert">
        <span>⚠</span> {error.message}
      </p>
    )}
  </div>
);

const BookingForm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({ mode: 'onBlur' });

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form submitted:', data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass =
    'flex-1 bg-transparent py-3 pr-4 text-sm font-body text-cream-50 placeholder-cream-100/25 outline-none w-full';

  return (
    <section
      id="booking"
      ref={ref}
      className="relative py-24 lg:py-32 bg-charcoal-900 overflow-hidden"
      aria-labelledby="booking-heading"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute -right-40 top-1/3 w-96 h-96 rounded-full bg-gold-500/4 blur-[120px]" />
      <div className="pattern-bg absolute inset-0 opacity-15" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start">

          {/* ── Left: Text ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-28"
          >
            <span className="inline-block text-xs font-body font-600 tracking-widest uppercase text-gold-400 mb-4">
              Get Started
            </span>
            <h2 id="booking-heading" className="font-display font-700 text-3xl md:text-4xl text-cream-50 mb-5">
              Book Your{' '}
              <span className="text-gold-gradient">Free Consultation</span>
            </h2>
            <div className="w-12 h-0.5 bg-gold-gradient rounded-full mb-6" />
            <p className="font-body text-cream-100/55 leading-relaxed mb-8">
              Schedule a free 30-minute session with our mentors. We&apos;ll
              understand your goals, assess your current knowledge, and
              recommend the perfect course for you — no pressure, no sales pitch.
            </p>

            {/* What to expect */}
            <div className="flex flex-col gap-4">
              {[
                { title: 'Personalized Assessment', desc: 'We evaluate your current trading level and experience.' },
                { title: 'Course Recommendation', desc: 'Get an honest recommendation tailored to your goals.' },
                { title: 'Live Q&A', desc: 'Ask anything about the market, strategies, or our courses.' },
                { title: 'No Obligation', desc: 'Zero pressure. Book, learn, and decide on your own timeline.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-body font-600 text-cream-50">{item.title}</p>
                    <p className="text-xs text-cream-100/45 font-body">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact alternative */}
            <div className="mt-8 glass rounded-2xl p-5 border border-gold-500/12">
              <p className="text-xs text-cream-100/40 font-body mb-3">Or reach us directly:</p>
              <div className="flex flex-col gap-2">
                <a href="tel:+919876543210" className="flex items-center gap-2 text-sm font-body text-cream-100/65 hover:text-gold-400 transition-colors">
                  <Phone className="w-4 h-4 text-gold-400/60" />
                  +91 98765 43210
                </a>
                <a href="mailto:info@growwelltrading.com" className="flex items-center gap-2 text-sm font-body text-cream-100/65 hover:text-gold-400 transition-colors">
                  <Mail className="w-4 h-4 text-gold-400/60" />
                  info@growwelltrading.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              /* Success state */
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-10 border border-emerald-500/30 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="font-display font-700 text-2xl text-cream-50 mb-3">Booking Confirmed!</h3>
                <p className="font-body text-cream-100/55">
                  Thank you! Our team will contact you within 24 hours to confirm your consultation slot.
                </p>
                <p className="text-xs text-cream-100/30 font-body mt-4">
                  Check your email for a confirmation. WhatsApp us if urgent.
                </p>
              </motion.div>
            ) : (
              /* Form */
              <div className="glass rounded-2xl p-6 md:p-8 border border-gold-500/12 shadow-card">
                <h3 className="font-display font-600 text-xl text-cream-50 mb-6">
                  Book a Free Session
                </h3>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-4"
                  aria-label="Free consultation booking form"
                  noValidate
                >
                  {/* Name */}
                  <InputField label="Full Name" icon={User} error={errors.name} id="name">
                    <input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      className={inputClass}
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      {...register('name', {
                        required: 'Full name is required',
                        minLength: { value: 2, message: 'Name must be at least 2 characters' },
                      })}
                    />
                  </InputField>

                  {/* Phone */}
                  <InputField label="Phone Number" icon={Phone} error={errors.phone} id="phone">
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className={inputClass}
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      {...register('phone', {
                        required: 'Phone number is required',
                        pattern: {
                          value: /^[6-9]\d{9}$/,
                          message: 'Enter a valid 10-digit Indian mobile number',
                        },
                      })}
                    />
                  </InputField>

                  {/* Email */}
                  <InputField label="Email Address" icon={Mail} error={errors.email} id="email">
                    <input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      className={inputClass}
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      {...register('email', {
                        required: 'Email address is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Enter a valid email address',
                        },
                      })}
                    />
                  </InputField>

                  {/* Course */}
                  <InputField label="Course Interested In" icon={BookOpen} error={errors.course} id="course">
                    <select
                      id="course"
                      className={`${inputClass} appearance-none cursor-pointer`}
                      aria-required="true"
                      aria-invalid={!!errors.course}
                      {...register('course', { required: 'Please select a course' })}
                    >
                      <option value="" className="bg-charcoal-900">Select a course...</option>
                      {courseOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-charcoal-900">{opt}</option>
                      ))}
                    </select>
                  </InputField>

                  {/* Timing */}
                  <InputField label="Preferred Timing" icon={Clock} error={errors.timing} id="timing">
                    <select
                      id="timing"
                      className={`${inputClass} appearance-none cursor-pointer`}
                      aria-required="true"
                      aria-invalid={!!errors.timing}
                      {...register('timing', { required: 'Please select a timing' })}
                    >
                      <option value="" className="bg-charcoal-900">Select preferred time...</option>
                      {timingOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-charcoal-900">{opt}</option>
                      ))}
                    </select>
                  </InputField>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-body font-600 text-cream-100/60 tracking-wide uppercase">
                      Message (Optional)
                    </label>
                    <div className="relative glass rounded-xl border border-white/8 focus-within:border-gold-500/50 transition-all duration-300">
                      <div className="pl-4 pt-3.5 text-gold-400/50 absolute" aria-hidden="true">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <textarea
                        id="message"
                        rows={3}
                        placeholder="Tell us about your trading experience or any specific questions..."
                        className="w-full bg-transparent pl-10 pr-4 py-3 text-sm font-body text-cream-50 placeholder-cream-100/25 outline-none resize-none"
                        {...register('message')}
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl bg-gold-gradient text-charcoal-900 font-body font-600 text-base shadow-gold hover:shadow-gold-lg hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 transition-all duration-300"
                    aria-label="Submit consultation booking request"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Booking your slot...
                      </>
                    ) : (
                      <>
                        Book My Free Consultation
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-cream-100/30 font-body">
                    🔒 Your information is secure. We never share or sell your data.
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;