import { lazy, Suspense } from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';

const About = lazy(() => import('../components/About'));
const Courses = lazy(() => import('../components/Courses'));
const WhyChooseUs = lazy(() => import('../components/WhyChooseUs'));
const Testimonials = lazy(() => import('../components/Testimonials'));

const BookingForm = lazy(() => import('../components/BookingForm'));
const CTASection = lazy(() => import('../components/CTASection'));

const SectionLoader = () => (
  <div className="py-24 flex items-center justify-center" aria-hidden="true">
    <div className="flex gap-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="w-2 h-2 rounded-full bg-gold-500/30 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </div>
  </div>
);

const Home = () => (
  <>
    <SEO
      title="Grow Well Trading Academy | Master Stock Market Trading in India"
      description="Join India's premium trading academy led by expert husband-wife mentors. Learn buying & selling strategies, get live mentorship, and start your profitable trading journey. 1500+ students trained."
      url="https://growwelltradingacademy.com"
    />
    <Hero />
    <Suspense fallback={<SectionLoader />}><About /></Suspense>
    <Suspense fallback={<SectionLoader />}><Courses /></Suspense>
    <Suspense fallback={<SectionLoader />}><WhyChooseUs /></Suspense>
    <Suspense fallback={<SectionLoader />}><Testimonials /></Suspense>
  
    <Suspense fallback={<SectionLoader />}><BookingForm /></Suspense>
    <Suspense fallback={<SectionLoader />}><CTASection /></Suspense>
  </>
);

export default Home;