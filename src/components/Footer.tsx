import { Link } from 'react-router-dom'
import { Github, Linkedin, Twitter, Mail, Globe } from 'lucide-react'

const footerLinks = {
  Services: [
    'Software Development',
    'Performance Testing',
    'Security Testing',
    'Test Automation',
    'Cloud Infrastructure',
    'DevOps & CI/CD',
  ],
  Company: ['About Us', 'Careers', 'Blog', 'Case Studies', 'Partners', 'Contact'],
  Resources: ['Documentation', 'API Reference', 'Status Page', 'Changelog', 'Support', 'Community'],
}

const socials = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Globe, href: 'https://odsaglobal.com', label: 'Website' },
]

export default function Footer() {
  return (
    <footer className="relative bg-navy-900 border-t border-white/5">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />

      <div className="w-full px-6 lg:px-12 xl:px-20">
        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-16">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="inline-flex flex-col mb-4 group w-fit">
              <div className="relative">
                <img
                  src="/logo.png"
                  alt="ODSA Global"
                  className="h-20 w-auto transition-transform group-hover:scale-105"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
                <span className="absolute bottom-1 left-0 right-0 text-center text-sm font-semibold tracking-widest text-white">
                  global.com
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              Building Digital Solutions. Empowering Businesses. Driving Growth.
              <br />
              Your trusted partner for end-to-end software engineering excellence.
            </p>

            {/* Contact */}
            <a
              href="mailto:hello@odsaglobal.com"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-brand-cyan transition-colors duration-200 mb-2"
            >
              <Mail size={14} />
              hello@odsaglobal.com
            </a>
            <a
              href="https://odsaglobal.com"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-brand-cyan transition-colors duration-200"
            >
              <Globe size={14} />
              odsaglobal.com
            </a>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 glass-card rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 border border-white/8 transition-all duration-200 hover:scale-110"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-white mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <span className="text-sm text-slate-500 hover:text-slate-200 transition-colors cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} ODSAGlobal Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-600">
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Cookie Policy</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  )
}
