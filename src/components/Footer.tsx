import { Link } from 'react-router-dom'
import { Linkedin, Twitter, Instagram, Mail } from 'lucide-react'
import { useState } from 'react'

const companyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

const serviceLinks = [
  { label: 'Software Development', slug: 'software-development' },
  { label: 'Performance Testing', slug: 'performance-testing' },
  { label: 'Security Testing', slug: 'security-testing' },
  { label: 'Test Automation', slug: 'test-automation' },
  { label: 'Cloud Infrastructure', slug: 'cloud-infrastructure' },
  { label: 'DevOps & CI/CD', slug: 'devops-cicd' },
]

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'Terms of Service', to: '/terms-of-service' },
]

const socials = [
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'X(Twitter)' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Mail, href: 'mailto:hello@odsaglobal.com', label: 'Email' },
]

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="bg-black text-white">

      {/* ── Link grid ── */}
      <div className="px-6 lg:px-12 xl:px-20 pt-20 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <p className="text-white font-black text-xl tracking-tight mb-4">ODSA Global</p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs mb-6">
              Engineering-first software delivery — from product development to cloud infrastructure.
            </p>
            <a href="mailto:hello@odsaglobal.com" className="text-sm text-slate-300 hover:text-white transition-colors">
              hello@odsaglobal.com
            </a>
            <div className="flex items-center gap-4 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-slate-500 hover:text-white transition-colors"
                >
                  <s.icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">Company</p>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">Services</p>
            <ul className="space-y-3">
              {serviceLinks.map((l) => (
                <li key={l.slug}>
                  <Link to={`/services/${l.slug}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Subscribe */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">Legal</p>
            <ul className="space-y-3 mb-10">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Subscribe</p>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">Join our community to receive updates</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-white/[0.06] border border-white/10 text-sm text-white placeholder-slate-500 px-3 py-2.5 rounded-lg outline-none focus:border-white/25 transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-white text-black text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg hover:bg-slate-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
            <p className="text-[11px] text-slate-600 mt-2">By subscribing, you agree to our Privacy Policy</p>
          </div>

        </div>
      </div>

      {/* ── Divider ── */}
      <div className="border-t border-white/[0.07] mx-6 lg:mx-12 xl:mx-20" />

      {/* ── Giant watermark ── */}
      <div className="overflow-hidden pointer-events-none select-none">
        <p
          className="text-center font-black leading-none w-full text-white"
          style={{ fontSize: '15vw', opacity: 0.04, marginBottom: '-0.05em' }}
        >
          ODSAGlobal
        </p>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/[0.07] px-6 lg:px-12 xl:px-20 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-slate-500">© 2026 ODSA Global · All rights reserved</p>
        <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-widest">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
          <span className="text-slate-700">·</span>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <span className="text-slate-700">·</span>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">X(Twitter)</a>
        </div>
      </div>

    </footer>
  )
}
