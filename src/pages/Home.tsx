import { lazy, Suspense } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import FloatingCTA from '../components/FloatingCTA'

const About = lazy(() => import('../components/About'))
const FeaturedVillas = lazy(() => import('../components/FeaturedVillas'))
const Amenities = lazy(() => import('../components/Amenities'))
const Gallery = lazy(() => import('../components/Gallery'))
const Reviews = lazy(() => import('../components/Reviews'))
const Nearby = lazy(() => import('../components/Nearby'))
const Pricing = lazy(() => import('../components/Pricing'))
const Booking = lazy(() => import('../components/Booking'))
const Footer = lazy(() => import('../components/Footer'))

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-8 h-8 border-2 border-luxury-gold/30 border-t-luxury-gold rounded-full animate-spin" />
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Suspense fallback={<SectionLoader />}>
        <About />
        <FeaturedVillas />
        <Amenities />
        <Gallery />
        <Reviews />
        <Nearby />
        <Pricing />
        <Booking />
        <Footer />
      </Suspense>
      <FloatingCTA />
    </>
  )
}
