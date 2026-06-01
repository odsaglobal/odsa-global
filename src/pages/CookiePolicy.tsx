import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHeader from '../components/PageHeader'

const sections = [
  {
    id: 'what-are-cookies',
    num: '01',
    title: 'What Are Cookies?',
    content: [
      'Cookies are small text files that are placed on your device (computer, tablet, or mobile) when you visit a website. They are widely used to make websites work more efficiently and to provide information to the owners of the site.',
    ],
  },
  {
    id: 'how-we-use',
    num: '02',
    title: 'How We Use Cookies',
    content: [
      'ODSAGlobal Pvt. Ltd. uses cookies to enhance your browsing experience, analyse site traffic, understand user behaviour, and personalise content.',
      'Cookies help us remember your preferences and settings, keep you signed in securely, and understand which parts of our website are most useful to you.',
    ],
  },
  {
    id: 'types-of-cookies',
    num: '03',
    title: 'Types of Cookies We Use',
    content: [
      'Essential Cookies: These are necessary for the website to function and cannot be switched off. They are usually set in response to actions made by you, such as setting your privacy preferences or logging in.',
      'Analytics Cookies: These help us understand how visitors interact with our website by collecting and reporting information anonymously. We use this data to improve our website and services.',
      'Preference Cookies: These enable the website to remember choices you make (such as language or region) to provide a more personalised experience.',
      'Marketing Cookies: These are used to track visitors across websites to allow us to display relevant advertisements.',
    ],
  },
  {
    id: 'third-party-cookies',
    num: '04',
    title: 'Third-Party Cookies',
    content: [
      'Some cookies on our website are placed by third-party services such as Google Analytics, Firebase, and social media platforms. These third parties have their own privacy and cookie policies that govern how they use such information.',
      'We do not control these third-party cookies. You can opt out of analytics tracking by visiting Google\'s opt-out page.',
    ],
  },
  {
    id: 'managing-cookies',
    num: '05',
    title: 'Managing Cookies',
    content: [
      'Most web browsers allow you to control cookies through their settings. You can set your browser to refuse cookies, delete existing cookies, or alert you when cookies are being set.',
      'Please note that disabling or blocking cookies may affect the functionality of some parts of our website. To manage cookies, visit your browser\'s help documentation or settings page.',
    ],
  },
  {
    id: 'cookie-duration',
    num: '06',
    title: 'Cookie Duration',
    content: [
      'Session Cookies: These are temporary and are deleted when you close your browser.',
      'Persistent Cookies: These remain on your device for a specified period or until you delete them. They are used to remember your preferences across visits.',
    ],
  },
  {
    id: 'your-consent',
    num: '07',
    title: 'Your Consent',
    content: [
      'By continuing to use our website, you consent to the use of cookies in accordance with this Cookie Policy. If you do not agree, you may disable cookies in your browser settings, though this may affect your experience.',
    ],
  },
  {
    id: 'updates',
    num: '08',
    title: 'Updates to This Policy',
    content: [
      'We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our business practices. We encourage you to review this page periodically for the latest information.',
    ],
  },
  {
    id: 'contact-us',
    num: '09',
    title: 'Contact Us',
    content: [
      'If you have any questions about our use of cookies, please contact us at:',
      'ODSAGlobal Pvt. Ltd. · privacy@odsaglobal.com · odsaglobal.com',
    ],
  },
]

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <PageHeader
        label="Legal"
        title="Cookie Policy"
        subtitle="Effective 1 January 2025. Last updated 29 May 2026."
      />

      <div className="px-6 lg:px-12 xl:px-20 py-20">
        <div className="max-w-7xl mx-auto flex gap-16 items-start">

          {/* Sticky sidebar TOC */}
          <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-28 self-start">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Contents</p>
            <nav className="space-y-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="flex items-center gap-2.5 py-1.5 text-xs text-slate-500 hover:text-gray-900 transition-colors group"
                >
                  <span className="font-mono text-[10px] text-slate-300 group-hover:text-brand-cyan transition-colors">{s.num}</span>
                  <span>{s.title}</span>
                </a>
              ))}
            </nav>
            <div className="mt-10 pt-8 border-t border-black/[0.06]">
              <p className="text-xs text-slate-400 leading-relaxed">Questions?</p>
              <a href="mailto:privacy@odsaglobal.com" className="text-xs text-gray-900 font-semibold hover:underline mt-1 block">
                privacy@odsaglobal.com
              </a>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-6 mb-12 pb-8 border-b border-black/[0.06]">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Effective date</p>
                <p className="text-sm font-semibold text-gray-900">1 January 2025</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Last updated</p>
                <p className="text-sm font-semibold text-gray-900">29 May 2026</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Jurisdiction</p>
                <p className="text-sm font-semibold text-gray-900">India (IT Act 2000)</p>
              </div>
            </div>

            <div className="space-y-0 divide-y divide-black/[0.06]">
              {sections.map((section, i) => (
                <motion.div
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: i * 0.03 }}
                  className="py-10 scroll-mt-28"
                >
                  <div className="flex items-start gap-5">
                    <span className="font-mono text-xs font-black text-slate-300 mt-1 flex-shrink-0 w-6">{section.num}</span>
                    <div className="flex-1">
                      <h2 className="text-lg font-black text-gray-900 mb-4">{section.title}</h2>
                      <div className="space-y-3">
                        {section.content.map((para, j) => (
                          <p key={j} className="text-sm text-slate-600 leading-relaxed">{para}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
