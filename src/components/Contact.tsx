import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  User,
  Building2,
  MessageSquare,
  ChevronDown,
  Phone,
  MapPin,
  Clock,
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
    <section id="contact" className="relative py-28 bg-navy-900 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-brand-cyan/5 blur-3xl -top-32 -left-32 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-brand-purple/5 blur-3xl bottom-0 -right-32 pointer-events-none" />

      <div className="w-full px-6 lg:px-12 xl:px-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4 inline-block">Get In Touch</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-4 mb-4">
            Let's Build <span className="gradient-text">Together</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base">
            Have a project in mind? Tell us about it and we'll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-6xl mx-auto">

          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Info card */}
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex flex-col gap-5">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Contact Information</h3>
                <p className="text-sm text-slate-400">Reach us through any of the channels below.</p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center flex-shrink-0">
                    <Mail size={15} className="text-brand-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Email</p>
                    <a href="mailto:contact@odsaglobal.com" className="text-sm text-slate-300 hover:text-brand-cyan transition-colors">
                      contact@odsaglobal.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center flex-shrink-0">
                    <Phone size={15} className="text-brand-purple" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Phone</p>
                    <a href="tel:+1234567890" className="text-sm text-slate-300 hover:text-brand-purple transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center flex-shrink-0">
                    <MapPin size={15} className="text-brand-pink" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Location</p>
                    <p className="text-sm text-slate-300">Global · Remote-first</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-lime-500/10 border border-lime-500/20 flex items-center justify-center flex-shrink-0">
                    <Clock size={15} className="text-lime-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Response Time</p>
                    <p className="text-sm text-slate-300">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What happens next card */}
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6">
              <h4 className="text-sm font-bold text-white mb-4">What happens next?</h4>
              <ol className="flex flex-col gap-4">
                {[
                  { n: '01', label: 'We review your request', desc: 'Our team reads every submission carefully.' },
                  { n: '02', label: 'Discovery call', desc: 'We schedule a 30-min call to understand your needs.' },
                  { n: '03', label: 'Proposal & timeline', desc: 'You receive a detailed proposal within 48 hours.' },
                ].map((step) => (
                  <li key={step.n} className="flex gap-3">
                    <span className="text-xs font-mono font-bold text-brand-cyan w-6 flex-shrink-0 mt-0.5">{step.n}</span>
                    <div>
                      <p className="text-xs font-semibold text-slate-300">{step.label}</p>
                      <p className="text-xs text-slate-500">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-7">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 gap-4 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                      <CheckCircle2 size={32} className="text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                    <p className="text-slate-400 text-sm max-w-xs">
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
                    className="flex flex-col gap-5"
                  >
                    {status === 'error' && (
                      <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                        <AlertCircle size={15} />
                        Something went wrong. Please try again.
                      </div>
                    )}

                    {/* Row: Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field
                        label="Full Name"
                        required
                        icon={<User size={14} />}
                        error={errors.name}
                      >
                        <input
                          type="text"
                          placeholder="John Smith"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className={inputCls(!!errors.name)}
                        />
                      </Field>

                      <Field
                        label="Email Address"
                        required
                        icon={<Mail size={14} />}
                        error={errors.email}
                      >
                        <input
                          type="email"
                          placeholder="john@company.com"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className={inputCls(!!errors.email)}
                        />
                      </Field>
                    </div>

                    {/* Row: Company + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Company" icon={<Building2 size={14} />}>
                        <input
                          type="text"
                          placeholder="Acme Inc. (optional)"
                          value={form.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          className={inputCls(false)}
                        />
                      </Field>

                      <Field label="Phone" icon={<Phone size={14} />}>
                        <input
                          type="tel"
                          placeholder="+1 234 567 890 (optional)"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className={inputCls(false)}
                        />
                      </Field>
                    </div>

                    {/* Service dropdown */}
                    <Field
                      label="Service of Interest"
                      required
                      icon={<ChevronDown size={14} className={`transition-transform ${serviceOpen ? 'rotate-180' : ''}`} />}
                      error={errors.service}
                      iconRight
                    >
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setServiceOpen((o) => !o)}
                          className={`w-full text-left ${inputCls(!!errors.service)} flex items-center justify-between`}
                        >
                          <span className={form.service ? 'text-white' : 'text-slate-500'}>
                            {form.service || 'Select a service...'}
                          </span>
                          <ChevronDown
                            size={14}
                            className={`text-slate-500 transition-transform flex-shrink-0 ${serviceOpen ? 'rotate-180' : ''}`}
                          />
                        </button>

                        <AnimatePresence>
                          {serviceOpen && (
                            <motion.ul
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.15 }}
                              className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-navy-800 border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/40"
                            >
                              {SERVICES.map((s) => (
                                <li key={s}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      handleChange('service', s)
                                      setServiceOpen(false)
                                    }}
                                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                                      form.service === s
                                        ? 'text-brand-cyan bg-brand-cyan/8'
                                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                    }`}
                                  >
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
                    <Field
                      label="Message"
                      required
                      icon={<MessageSquare size={14} />}
                      error={errors.message}
                    >
                      <textarea
                        rows={5}
                        placeholder="Tell us about your project, goals, and any specific requirements..."
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        className={`${inputCls(!!errors.message)} resize-none`}
                      />
                    </Field>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary flex items-center justify-center gap-2 py-3.5 text-sm font-bold disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={15} />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-slate-600 text-center">
                      By submitting this form you agree to our privacy policy. We never share your data.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function inputCls(hasError: boolean) {
  return [
    'w-full bg-navy-900 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600',
    'focus:outline-none focus:ring-1 transition-all duration-200',
    hasError
      ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
      : 'border-white/8 focus:border-brand-cyan/50 focus:ring-brand-cyan/10 hover:border-white/15',
  ].join(' ')
}

function Field({
  label,
  required,
  icon,
  iconRight,
  error,
  children,
}: {
  label: string
  required?: boolean
  icon?: React.ReactNode
  iconRight?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
        {!iconRight && icon && <span className="text-slate-500">{icon}</span>}
        {label}
        {required && <span className="text-brand-cyan">*</span>}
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
