import { useState, useEffect, FormEvent } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { collection, addDoc, getDocs, serverTimestamp, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'
import {
  MapPin, Clock, Briefcase, ArrowLeft,
  CheckCircle2, Loader2, AlertCircle, Send,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHeader from '../components/PageHeader'

interface Job {
  id: string
  title: string
  department: string
  location: string
  type: string
  experience: string
  description: string
  responsibilities: string[]
  requirements: string[]
  active: boolean
}

const defaultJobs: Job[] = [
  {
    id: 'swe-001',
    title: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'Remote / Bhubaneswar',
    type: 'Full-time',
    experience: '4+ years',
    description: 'Build scalable backend systems and APIs that power our product suite.',
    responsibilities: [
      'Design and implement robust, scalable backend services',
      'Collaborate with product and design teams on feature delivery',
      'Conduct code reviews and mentor junior engineers',
      'Drive technical decisions and architecture discussions',
    ],
    requirements: [
      'Proficiency in Node.js, TypeScript, or Python',
      'Experience with cloud platforms (AWS / GCP / Azure)',
      'Strong understanding of REST APIs and microservices',
      'Familiarity with CI/CD pipelines and DevOps practices',
    ],
    active: true,
  },
  {
    id: 'qa-001',
    title: 'QA Automation Engineer',
    department: 'Quality Assurance',
    location: 'Remote / Bhubaneswar',
    type: 'Full-time',
    experience: '2+ years',
    description: 'Ensure product quality through comprehensive automated and manual testing strategies.',
    responsibilities: [
      'Design and maintain automated test frameworks',
      'Write and execute test cases for web and API layers',
      'Integrate tests into CI/CD pipelines',
      'Report, track, and verify defects across sprints',
    ],
    requirements: [
      'Experience with Selenium, Playwright, or Cypress',
      'Understanding of performance and security testing',
      'Familiarity with Jira and agile workflows',
      'Strong analytical and debugging skills',
    ],
    active: true,
  },
  {
    id: 'fe-001',
    title: 'Frontend Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    experience: '2+ years',
    description: 'Craft beautiful, performant UIs using React and modern web technologies.',
    responsibilities: [
      'Build responsive, accessible UI components',
      'Optimize application performance and bundle size',
      'Collaborate closely with designers on pixel-perfect implementations',
      'Write clean, maintainable TypeScript code',
    ],
    requirements: [
      'Strong proficiency in React and TypeScript',
      'Experience with Tailwind CSS or similar utility frameworks',
      'Understanding of web performance and Core Web Vitals',
      'Familiarity with REST APIs and state management',
    ],
    active: true,
  },
  {
    id: 'devops-001',
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Remote / Bhubaneswar',
    type: 'Full-time',
    experience: '3+ years',
    description: 'Manage and evolve our cloud infrastructure and deployment pipelines.',
    responsibilities: [
      'Build and maintain CI/CD pipelines',
      'Manage Kubernetes clusters and containerized workloads',
      'Implement monitoring, alerting, and incident response',
      'Enforce security and compliance best practices',
    ],
    requirements: [
      'Experience with Kubernetes, Docker, and Terraform',
      'Familiarity with AWS, GCP, or Azure',
      'Strong scripting skills (Bash, Python)',
      'Knowledge of observability tools (Prometheus, Grafana)',
    ],
    active: true,
  },
]

interface AppForm {
  name: string
  email: string
  phone: string
  linkedin: string
  coverLetter: string
}

const emptyForm: AppForm = { name: '', email: '', phone: '', linkedin: '', coverLetter: '' }

function inputCls(hasError: boolean) {
  return [
    'w-full bg-gray-50 border rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-slate-400',
    'focus:outline-none focus:ring-2 transition-all duration-200',
    hasError
      ? 'border-red-500/50 focus:border-red-500/70 focus:ring-red-500/10'
      : 'border-black/[0.08] focus:border-[#4ADE80]/50 focus:ring-[#4ADE80]/10 hover:border-black/20',
  ].join(' ')
}

export default function JobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>()
  const navigate = useNavigate()
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)

  const [form, setForm] = useState<AppForm>(emptyForm)
  const [errors, setErrors] = useState<Partial<AppForm>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const q = query(collection(db, 'jobs'), where('active', '==', true))
        const snap = await getDocs(q)
        const all: Job[] = snap.empty
          ? defaultJobs
          : snap.docs.map(d => ({ id: d.id, ...d.data() } as Job))
        const found = all.find(j => j.id === jobId) ?? null
        setJob(found)
      } catch {
        const found = defaultJobs.find(j => j.id === jobId) ?? null
        setJob(found)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [jobId])

  function validate(): boolean {
    const e: Partial<AppForm> = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.trim()) e.email = 'Required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.coverLetter.trim()) e.coverLetter = 'Required'
    else if (form.coverLetter.trim().length < 20) e.coverLetter = 'Please write at least 20 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate() || !job) return
    setSubmitError('')
    setSubmitting(true)
    try {
      await addDoc(collection(db, 'applications'), {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || null,
        linkedin: form.linkedin.trim() || null,
        coverLetter: form.coverLetter.trim(),
        jobId: job.id,
        jobTitle: job.title,
        department: job.department,
        createdAt: serverTimestamp(),
      })
      setSubmitted(true)
      setForm(emptyForm)
    } catch {
      setSubmitError('Submission failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 size={28} className="animate-spin text-slate-400" />
      </div>
    )
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-40 gap-6">
          <p className="text-2xl font-black text-gray-900">Position not found</p>
          <Link to="/careers" className="btn-primary px-6 py-3 text-sm">Back to Careers</Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <PageHeader
        label={job.department}
        title={job.title}
        subtitle={`${job.location}  ·  ${job.type}  ·  ${job.experience}`}
      />

      <div className="px-6 lg:px-12 xl:px-20 py-20">
        <div className="max-w-7xl mx-auto">

          {/* Back link */}
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-gray-900 transition-colors mb-12"
          >
            <ArrowLeft size={14} /> Back to all positions
          </Link>

          <div className="flex flex-col lg:flex-row gap-16 items-start">

            {/* ── Left: Job details ── */}
            <div className="flex-1 min-w-0">

              {/* Meta strip */}
              <div className="flex flex-wrap gap-6 mb-10 pb-10 border-b border-black/[0.06]">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-sm font-semibold text-gray-900 flex items-center gap-1.5"><MapPin size={13} className="text-slate-400" />{job.location}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Type</p>
                  <p className="text-sm font-semibold text-gray-900 flex items-center gap-1.5"><Clock size={13} className="text-slate-400" />{job.type}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Experience</p>
                  <p className="text-sm font-semibold text-gray-900 flex items-center gap-1.5"><Briefcase size={13} className="text-slate-400" />{job.experience}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Department</p>
                  <p className="text-sm font-semibold text-gray-900">{job.department}</p>
                </div>
              </div>

              {/* Overview */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Overview</p>
                <p className="text-base text-slate-600 leading-relaxed mb-12">{job.description}</p>
              </motion.div>

              {/* Responsibilities */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }} className="mb-12">
                <p className="text-xs font-bold uppercase tracking-widest text-[#4ADE80] mb-5">Responsibilities</p>
                <ul className="space-y-3">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] mt-2 flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Requirements */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.14 }}>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">Requirements</p>
                <ul className="space-y-3">
                  {job.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-black/20 mt-2 flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* ── Right: Application form ── */}
            <div className="w-full lg:w-[420px] flex-shrink-0 lg:sticky lg:top-28 self-start">
              <div className="border border-black/[0.08] rounded-3xl overflow-hidden">

                {/* Form header */}
                <div className="px-8 pt-8 pb-6 border-b border-black/[0.06]">
                  <span className="section-tag mb-3 inline-block">Apply Now</span>
                  <h3 className="text-xl font-black text-gray-900">{job.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{job.department} · {job.location}</p>
                </div>

                <div className="px-8 py-8">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center text-center py-8 gap-4"
                      >
                        <div className="w-14 h-14 rounded-full bg-[#4ADE80]/10 border border-[#4ADE80]/20 flex items-center justify-center">
                          <CheckCircle2 size={28} className="text-[#4ADE80]" />
                        </div>
                        <h4 className="text-lg font-black text-gray-900">Application Submitted!</h4>
                        <p className="text-sm text-slate-500 max-w-xs">
                          Thanks for applying! We'll review your application and get back to you within 5–7 business days.
                        </p>
                        <button
                          onClick={() => setSubmitted(false)}
                          className="mt-2 text-xs font-semibold text-[#4ADE80] hover:underline"
                        >
                          Submit another application
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onSubmit={handleSubmit}
                        noValidate
                        className="space-y-5"
                      >
                        {submitError && (
                          <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-500">
                            <AlertCircle size={14} /> {submitError}
                          </div>
                        )}

                        {/* Name */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                            Full Name <span className="text-[#4ADE80]">*</span>
                          </label>
                          <input type="text" placeholder="John Doe" value={form.name}
                            onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: undefined })) }}
                            className={inputCls(!!errors.name)} />
                          {errors.name && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={10} />{errors.name}</p>}
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                            Email <span className="text-[#4ADE80]">*</span>
                          </label>
                          <input type="email" placeholder="john@email.com" value={form.email}
                            onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: undefined })) }}
                            className={inputCls(!!errors.email)} />
                          {errors.email && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={10} />{errors.email}</p>}
                        </div>

                        {/* Phone + LinkedIn */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Phone</label>
                            <input type="tel" placeholder="+91 …" value={form.phone}
                              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                              className={inputCls(false)} />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">LinkedIn</label>
                            <input type="url" placeholder="linkedin.com/in/…" value={form.linkedin}
                              onChange={e => setForm(f => ({ ...f, linkedin: e.target.value }))}
                              className={inputCls(false)} />
                          </div>
                        </div>

                        {/* Cover Letter */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                            Cover Letter <span className="text-[#4ADE80]">*</span>
                          </label>
                          <textarea rows={5} placeholder="Tell us why you're a great fit for this role..."
                            value={form.coverLetter}
                            onChange={e => { setForm(f => ({ ...f, coverLetter: e.target.value })); setErrors(er => ({ ...er, coverLetter: undefined })) }}
                            className={`${inputCls(!!errors.coverLetter)} resize-none`} />
                          {errors.coverLetter && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={10} />{errors.coverLetter}</p>}
                        </div>

                        {/* Resume note */}
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Attach your resume by emailing{' '}
                          <a href="mailto:careers@odsaglobal.com" className="text-[#4ADE80] hover:underline font-semibold">
                            careers@odsaglobal.com
                          </a>
                        </p>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 text-sm disabled:opacity-60"
                        >
                          {submitting
                            ? <><Loader2 size={15} className="animate-spin" /> Submitting…</>
                            : <><Send size={14} /> Submit Application</>}
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
