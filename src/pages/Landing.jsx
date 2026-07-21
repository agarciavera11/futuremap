import Navbar   from '../components/Navbar'
import Hero     from '../components/Hero'
import Features from '../components/Features'
import Stats    from '../components/Stats'
import Footer   from '../components/Footer'

export default function Landing() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <Footer />
    </div>
  )
}
