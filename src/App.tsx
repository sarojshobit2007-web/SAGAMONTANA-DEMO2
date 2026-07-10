import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FloatingCTA from './components/FloatingCTA';

// Lazy load below-fold sections
const About = lazy(() => import('./components/About'));
const FeaturedVillas = lazy(() => import('./components/FeaturedVillas'));
const Amenities = lazy(() => import('./components/Amenities'));
const Gallery = lazy(() => import('./components/Gallery'));
const Reviews = lazy(() => import('./components/Reviews'));
const Nearby = lazy(() => import('./components/Nearby'));
const Pricing = lazy(() => import('./components/Pricing'));
const Booking = lazy(() => import('./components/Booking'));
const Footer = lazy(() => import('./components/Footer'));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-8 h-8 border-2 border-luxury-gold/30 border-t-luxury-gold rounded-full animate-spin"></div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Hero - loaded eagerly */}
      <Hero />

      {/* Lazy loaded sections */}
      <Suspense fallback={<SectionLoader />}>
        <About />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <FeaturedVillas />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Amenities />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Gallery />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Reviews />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Nearby />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Pricing />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Booking />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>

      {/* Floating CTA */}
      <FloatingCTA />
    </div>
  );
}

export default App;
