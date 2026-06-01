import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHeader from '../components/PageHeader'

const sections = [
  {
    id: 'acceptance-of-terms',
    num: '01',
    title: 'Acceptance of Terms',
    content: [
      'By accessing or using the ODSAGlobal Pvt. Ltd. website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our services.',
    ],
  },
  {
    id: 'use-of-services',
    num: '02',
    title: 'Use of Services',
    content: [
      'You may use our services only for lawful purposes and in accordance with these Terms. You agree not to use our services in any way that violates applicable local, national, or international laws or regulations.',
      'You agree not to transmit any unsolicited or unauthorised advertising or promotional material, engage in any conduct that restricts or inhibits anyone\'s use of our services, or attempt to gain unauthorised access to any part of our systems.',
    ],
  },
  {
    id: 'intellectual-property',
    num: '03',
    title: 'Intellectual Property',
    content: [
      'All content on this website, including but not limited to text, graphics, logos, icons, images, and software, is the property of ODSAGlobal Pvt. Ltd. and is protected by applicable intellectual property laws.',
      'You may not reproduce, distribute, modify, create derivative works from, publicly display, or exploit any content from our website without our prior written consent.',
    ],
  },
  {
    id: 'user-accounts',
    num: '04',
    title: 'User Accounts',
    content: [
      'If you create an account with us, you are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.',
      'You agree to notify us immediately of any unauthorised use of your account. We reserve the right to terminate accounts, remove content, or cancel services at our sole discretion.',
    ],
  },
  {
    id: 'service-availability',
    num: '05',
    title: 'Service Availability',
    content: [
      'We strive to ensure our services are available at all times, but we do not guarantee uninterrupted access. We reserve the right to modify, suspend, or discontinue any part of our services at any time without prior notice.',
      'We will not be liable to you or any third party for any modification, suspension, or discontinuation of our services.',
    ],
  },
  {
    id: 'disclaimer',
    num: '06',
    title: 'Disclaimer of Warranties',
    content: [
      'Our services are provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement.',
      'We do not warrant that our services will be error-free, secure, or uninterrupted, or that defects will be corrected.',
    ],
  },
  {
    id: 'limitation-of-liability',
    num: '07',
    title: 'Limitation of Liability',
    content: [
      'To the fullest extent permitted by law, ODSAGlobal Pvt. Ltd. shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of, or inability to use, our services.',
      'Our total liability to you for any claims arising from these Terms or your use of our services shall not exceed the amount you paid us in the twelve months preceding the claim.',
    ],
  },
  {
    id: 'indemnification',
    num: '08',
    title: 'Indemnification',
    content: [
      'You agree to defend, indemnify, and hold harmless ODSAGlobal Pvt. Ltd. and its officers, directors, employees, and agents from any claims, liabilities, damages, and expenses arising from your use of our services or violation of these Terms.',
    ],
  },
  {
    id: 'third-party-links',
    num: '09',
    title: 'Third-Party Links',
    content: [
      'Our website may contain links to third-party websites or services. We have no control over the content or practices of these sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.',
    ],
  },
  {
    id: 'governing-law',
    num: '10',
    title: 'Governing Law',
    content: [
      'These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in Bhubaneswar, Odisha, India.',
    ],
  },
  {
    id: 'changes-to-terms',
    num: '11',
    title: 'Changes to Terms',
    content: [
      'We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services after any changes constitutes your acceptance of the new Terms.',
    ],
  },
  {
    id: 'contact-us',
    num: '12',
    title: 'Contact Us',
    content: [
      'If you have any questions about these Terms of Service, please contact us at:',
      'ODSAGlobal Pvt. Ltd. · legal@odsaglobal.com · odsaglobal.com',
    ],
  },
]

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <PageHeader
        label="Legal"
        title="Terms of Service"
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
              <a href="mailto:legal@odsaglobal.com" className="text-xs text-gray-900 font-semibold hover:underline mt-1 block">
                legal@odsaglobal.com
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
