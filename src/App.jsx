import StickyCTA from './components/StickyCTA'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BackgroundStory from './components/BackgroundStory'
import ProblemAmplification from './components/ProblemAmplification'
import RootCause from './components/RootCause'
import UniqueMechanism from './components/UniqueMechanism'
import ProductFeatures from './components/ProductFeatures'
import SocialProof from './components/SocialProof'
import OfferStack from './components/OfferStack'
import TransformationTimeline from './components/TransformationTimeline'
import FinalCTA from './components/FinalCTA'
import FAQ from './components/FAQ'
import FinalReviews from './components/FinalReviews'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal text-cream">
      <StickyCTA />
      <Navbar />
      <Hero />
      <BackgroundStory />
      <ProblemAmplification />
      <RootCause />
      <UniqueMechanism />
      <ProductFeatures />
      <SocialProof />
      <OfferStack />
      <TransformationTimeline />
      <FinalCTA />
      <FAQ />
      <FinalReviews />
      <Footer />
    </div>
  )
}
