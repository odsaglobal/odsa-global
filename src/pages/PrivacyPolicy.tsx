import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHeader from '../components/PageHeader'

const sections = [
  {
    id: 'information-we-collect',
    num: '01',
    title: 'Information We Collect',
    content: [
      'We collect information you provide directly to us, such as when you fill out a contact form, apply for a job, or create an account. This may include your name, email address, phone number, and any other information you choose to provide.',
      'We also automatically collect certain information about your device and how you interact with our website, including IP address, browser type, operating system, referring URLs, and pages visited.',
    ],
  },
  {
    id: 'how-we-use',
    num: '02',
    title: 'How We Use Your Information',
    content: [
      'We use the information we collect to provide, maintain, and improve our services, process job applications, respond to inquiries, and communicate with you about updates and offerings.',
      'We may also use your information to comply with legal obligations, protect against fraudulent or illegal activity, and enforce our terms and policies.',
    ],
  },
  {
    id: 'information-sharing',
    num: '03',
    title: 'Information Sharing',
    content: [
      'We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.',
      'We may disclose your information if required by law, court order, or governmental authority, or when we believe disclosure is necessary to protect our rights or the safety of others.',
    ],
  },
  {
    id: 'data-security',
    num: '04',
    title: 'Data Security',
    content: [
      'We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes SSL/TLS encryption, secure data storage, and regular security audits.',
      'However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.',
    ],
  },
  {
    id: 'cookies-and-tracking',
    num: '05',
    title: 'Cookies and Tracking',
    content: [
      'We use cookies and similar tracking technologies to enhance your experience on our website. Cookies are small data files stored on your device that help us remember your preferences and understand how you use our services.',
      'You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some portions of our website may not function properly.',
    ],
  },
  {
    id: 'third-party-links',
    num: '06',
    title: 'Third-Party Links',
    content: [
      'Our website may contain links to third-party websites. We have no control over the content, privacy policies, or practices of any third-party sites and assume no responsibility for them.',
      'We encourage you to review the privacy policies of any third-party sites you visit.',
    ],
  },
  {
    id: 'data-retention',
    num: '07',
    title: 'Data Retention',
    content: [
      'We retain your personal information for as long as necessary to fulfil the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.',
      'When your information is no longer needed, we will securely delete or anonymise it.',
    ],
  },
  {
    id: 'your-rights',
    num: '08',
    title: 'Your Rights',
    content: [
      'You have the right to access, correct, or delete your personal information at any time. You may also object to or restrict the processing of your data, and request data portability where applicable.',
      'To exercise any of these rights, please contact us at privacy@odsaglobal.com. We will respond to your request within 30 days.',
    ],
  },
  {
    id: 'childrens-privacy',
    num: '09',
    title: "Children's Privacy",
    content: [
      'Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have inadvertently collected information from a child, we will take steps to delete it promptly.',
    ],
  },
  {
    id: 'changes-to-policy',
    num: '10',
    title: 'Changes to This Policy',
    content: [
      'We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page with an updated effective date.',
      'Your continued use of our website following the posting of changes constitutes your acceptance of such changes.',
    ],
  },
  {
    id: 'contact-us',
    num: '11',
    title: 'Contact Us',
    content: [
      'If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:',
      'ODSAGlobal Pvt. Ltd. · privacy@odsaglobal.com · odsaglobal.com',
    ],
  },
]

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <PageHeader
        label="Legal"
        title="Privacy Policy"
        subtitle="Effective 1 January 2025. Last updated 29 May 2026."
      />

      <div className="px-6 lg:px-12 xl:px-20 py-20">
        <div className="max-w-7xl mx-auto flex gap-16 items-start">

          {/* ── Sticky sidebar TOC ── */}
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

          {/* ── Main content ── */}
          <div className="flex-1 min-w-0">

            {/* Meta strip */}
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

            {/* Sections */}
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
