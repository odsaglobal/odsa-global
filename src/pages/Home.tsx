import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'
import Clients from '../components/Clients'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Features />
        <Clients />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
