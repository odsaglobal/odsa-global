import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'
import {
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Mail,
  MapPin,
  Clock,
  Linkedin,
  Twitter,
} from 'lucide-react'

const SERVICES = [
  'Software Development',
  'Performance Testing',
  'Security Testing',
  'Test Automation',
  'Cloud Infrastructure',
  'DevOps & CI/CD',
  'Other / General Enquiry',
]

interface FormData {
  name: string
  email: string
  company: string
  phone: string
  service: string
  message: string
}

const EMPTY: FormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
  service: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState<FormData>(EMPTY)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serviceOpen, setServiceOpen] = useState(false)

  function validate(): boolean {
    const e: Partial<FormData> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.service) e.service = 'Please select a service'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setStatus('loading')
    try {
      const docRef = await addDoc(collection(db, 'contactRequests'), {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        company: form.company.trim() || null,
        phone: form.phone.trim() || null,
        service: form.service,
        message: form.message.trim(),
        status: 'new',
        createdAt: serverTimestamp(),
      })
      console.log('[Contact] Saved to Firestore, doc ID:', docRef.id)
      setStatus('success')
      setForm(EMPTY)
    } catch (err) {
      console.error('[Contact] Firestore write failed:', err)
      setStatus('error')
    }
  }

  function handleChange(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  return (
    <section id="contact" className="bg-white">
      <div className="w-full px-6 lg:px-12 xl:px-20 py-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">

          {/* ── Left info panel ── */}
          <aside className="w-full lg:w-72 flex-shrink-0 lg:sticky lg:top-28 self-start">

            {/* Quick details */}
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <Mail size={15} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Email us</p>
                  <a href="mailto:hello@odsaglobal.com" className="text-sm font-semibold text-gray-900 hover:underline">
                    hello@odsaglobal.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <MapPin size={15} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Office</p>
                  <p className="text-sm font-semibold text-gray-900">Bhubaneswar, Odisha</p>
                  <p className="text-xs text-slate-500">India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <Clock size={15} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Response time</p>
                  <p className="text-sm font-semibold text-gray-900">Within 24 hours</p>
                  <p className="text-xs text-slate-500">Mon – Fri, 9am – 6pm IST</p>
                </div>
              </div>
            </div>

            <div className="border-t border-black/[0.06] pt-8">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Follow us</p>
              <div className="flex items-center gap-3">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-colors">
                  <Linkedin size={15} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-colors">
                  <Twitter size={15} />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-px bg-black/[0.06] rounded-2xl overflow-hidden">
              {[
                { value: '50+', label: 'Projects Delivered' },
                { value: '24h', label: 'Avg. Response' },
                { value: '98%', label: 'Client Satisfaction' },
                { value: '5+', label: 'Years Experience' },
              ].map((s) => (
                <div key={s.label} className="bg-white p-4">
                  <p className="text-xl font-black text-gray-900">{s.value}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </aside>

          {/* ── Form ── */}
          <div className="flex-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-24 gap-5 text-center border border-black/[0.07] rounded-3xl bg-gray-50"
              >
                <div className="w-16 h-16 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center">
                  <CheckCircle2 size={30} className="text-brand-cyan" />
                </div>
                <h3 className="text-2xl font-black text-gray-900">Message Sent!</h3>
                <p className="text-slate-600 text-sm max-w-xs">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-xs font-semibold text-brand-cyan hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-6"
              >
                {status === 'error' && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                    <AlertCircle size={15} />
                    Something went wrong. Please try again.
                  </div>
                )}

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Full Name" required error={errors.name}>
                    <input type="text" placeholder="John Smith" value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)} className={inputCls(!!errors.name)} />
                  </Field>
                  <Field label="Email Address" required error={errors.email}>
                    <input type="email" placeholder="john@company.com" value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)} className={inputCls(!!errors.email)} />
                  </Field>
                </div>

                {/* Company + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Company">
                    <input type="text" placeholder="Acme Inc. (optional)" value={form.company}
                      onChange={(e) => handleChange('company', e.target.value)} className={inputCls(false)} />
                  </Field>
                  <Field label="Phone">
                    <input type="tel" placeholder="+1 234 567 890 (optional)" value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)} className={inputCls(false)} />
                  </Field>
                </div>

                {/* Service dropdown */}
                <Field label="Service of Interest" required error={errors.service}>
                  <div className="relative">
                    <button type="button" onClick={() => setServiceOpen((o) => !o)}
                      className={`w-full text-left ${inputCls(!!errors.service)} flex items-center justify-between`}>
                      <span className={form.service ? 'text-gray-900' : 'text-slate-400'}>
                        {form.service || 'Select a service...'}
                      </span>
                      <ChevronDown size={14} className={`text-slate-500 transition-transform flex-shrink-0 ${serviceOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {serviceOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }}
                          className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white border border-black/[0.1] rounded-xl overflow-hidden shadow-lg"
                        >
                          {SERVICES.map((s) => (
                            <li key={s}>
                              <button type="button"
                                onClick={() => { handleChange('service', s); setServiceOpen(false) }}
                                className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                                  form.service === s
                                    ? 'text-brand-cyan bg-brand-cyan/10'
                                    : 'text-slate-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}>
                                {s}
                              </button>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </Field>

                {/* Message */}
                <Field label="Message" required error={errors.message}>
                  <textarea rows={5} placeholder="Tell us about your project, goals, and any specific requirements..."
                    value={form.message} onChange={(e) => handleChange('message', e.target.value)}
                    className={`${inputCls(!!errors.message)} resize-none`} />
                </Field>

                {/* Submit */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary flex items-center gap-2 px-8 py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
                    ) : (
                      <>Send Message <Send size={14} /></>
                    )}
                  </button>
                  <p className="text-xs text-slate-600">
                    We never share your data. Reply within 24 hours.
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function inputCls(hasError: boolean) {
  return [
    'w-full bg-gray-50 border rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-slate-400',
    'focus:outline-none focus:ring-2 transition-all duration-200',
    hasError
      ? 'border-red-500/50 focus:border-red-500/70 focus:ring-red-500/10'
      : 'border-black/[0.08] focus:border-brand-cyan/50 focus:ring-brand-cyan/10 hover:border-black/20',
  ].join(' ')
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold text-slate-600 tracking-wide uppercase">
        {label}
        {required && <span className="text-brand-cyan ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1 text-xs text-red-400"
        >
          <AlertCircle size={11} />
          {error}
        </motion.p>
      )}
    </div>
  )
}

