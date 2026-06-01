import Navbar from '../components/Navbar'
import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <PageHeader
        label="Get In Touch"
        title="We'd love to hear from you."
        subtitle="Tell us about your project and we'll get back to you within 24 hours with a plan."
      />
      <Contact />
      <Footer />
    </div>
  )
}
