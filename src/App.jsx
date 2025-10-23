import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Destinations from './components/Destinations'
import Directors from './components/Directors'
import SuccessStories from './components/SuccessStories'
import Newsletter from './components/Newsletter'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MobileMenu from './components/MobileMenu'

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="font-sans overflow-x-hidden">
      <Navbar onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
      <Hero />
      <About />
      <Services />
      <Destinations />
      <Directors />
      <SuccessStories />
      <Newsletter />
      <Contact />
      <Footer />
    </div>
  )
}

export default App