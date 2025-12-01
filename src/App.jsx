import './App.css'
import BestSellers from './components/BestSellers'
import BrandTrustSection from './components/BrandTrustSection'
import CharitableSection from './components/CharitableSection'
import CTASection from './components/CTASection'
import FollowUsSection from './components/FollowUsSection'
import FooterBottomSection from './components/FooterBottomSection'
import FooterTopSection from './components/FooterTopSection'
import HelpSection from './components/HelpSection'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import NutritionSection from './components/NutritionSection'
import SmartHealthSection from './components/SmartHealthSection'
import TestimonialsSection from './components/TestimonialsSection'

function App() {
 

  return (
<>
  <Navbar/>
  <Hero/>
  <NutritionSection/>
  <BestSellers/>
  <BrandTrustSection/>
  <SmartHealthSection/>
  <CharitableSection/>
  <TestimonialsSection/>
  <FollowUsSection/>
  <HelpSection/>
  <CTASection/>
  <FooterTopSection/>
  <FooterBottomSection/>
</>
  )
}

export default App
