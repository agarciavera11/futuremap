import Navbar   from '../components/Navbar'
import Hero     from '../components/Hero'
import Features from '../components/Features'
import Stats    from '../components/Stats'
import CTA      from '../components/CTA'
import Footer   from '../components/Footer'

export default function Landing() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <CTA />
      <Footer />
    </div>
  )
}
