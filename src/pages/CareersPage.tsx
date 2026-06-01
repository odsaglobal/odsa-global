import { useState, useEffect, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Briefcase, MapPin, Clock, ChevronRight, X, Upload,
  CheckCircle2, Loader2, AlertCircle, Building2, Users, Zap, Heart
} from 'lucide-react'
import { collection, addDoc, getDocs, serverTimestamp, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'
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

interface ApplicationForm {
  name: string
  email: string
  phone: string
  linkedin: string
  coverLetter: string
  jobId: string
  jobTitle: string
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

const perks = [
  { icon: Zap, title: 'Remote First', desc: 'Work from anywhere in the world, on your schedule.' },
  { icon: Users, title: 'Great Team', desc: 'Collaborate with talented engineers across domains.' },
  { icon: Heart, title: 'Health Benefits', desc: 'Comprehensive health and wellness coverage.' },
  { icon: Building2, title: 'Growth Path', desc: 'Clear career progression with mentorship support.' },
]

const emptyForm: ApplicationForm = {
  name: '', email: '', phone: '', linkedin: '', coverLetter: '', jobId: '', jobTitle: '',
}

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [form, setForm] = useState<ApplicationForm>(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    async function fetchJobs() {
      try {
        const q = query(collection(db, 'jobs'), where('active', '==', true))
        const snap = await getDocs(q)
        if (snap.empty) {
          setJobs(defaultJobs)
        } else {
          setJobs(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job)))
        }
      } catch {
        setJobs(defaultJobs)
      }
    }
    fetchJobs()
  }, [])

  const departments = ['All', ...Array.from(new Set(jobs.map(j => j.department)))]
  const filtered = filter === 'All' ? jobs : jobs.filter(j => j.department === filter)

  const openApply = (job: Job) => {
    setSelectedJob(job)
    setForm({ ...emptyForm, jobId: job.id, jobTitle: job.title })
    setSubmitted(false)
    setError('')
    setShowApplyModal(true)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.coverLetter.trim()) return
    setError('')
    setSubmitting(true)
    try {
      await addDoc(collection(db, 'applications'), {
        ...form,
        createdAt: serverTimestamp(),
      })
      setSubmitted(true)
    } catch {
      setError('Submission failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <PageHeader
        label="Careers"
        title="Build the future with us."
        subtitle="Join ODSAGlobal and work on meaningful problems at the intersection of software engineering, quality assurance, and cloud infrastructure."
      />

      {/* Perks */}
      <section className="py-20 border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/[0.06]">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white p-8 hover:bg-gray-50 transition-colors duration-200"
              >
                <perk.icon size={20} className="text-[#4ADE80] mb-4" strokeWidth={1.5} />
                <h3 className="text-base font-semibold text-gray-900 mb-1">{perk.title}</h3>
                <p className="text-sm text-slate-500">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-24">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="section-label mb-3">Opportunities</p>
              <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
                Open positions{' '}
                <span className="text-slate-400 text-2xl font-light">({filtered.length})</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {departments.map(dept => (
                <button
                  key={dept}
                  onClick={() => setFilter(dept)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                    filter === dept
                      ? 'bg-[#4ADE80] text-black border-[#4ADE80]'
                      : 'bg-transparent text-slate-500 hover:text-gray-900 border-black/[0.15]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-black/[0.06]">
            {filtered.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-black/[0.06] group cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
              >
                <div className="px-6 py-7 flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#4ADE80] transition-colors">
                        {job.title}
                      </h3>
                      <span className="px-2.5 py-0.5 text-xs font-medium text-slate-500 border border-black/[0.12] rounded-full">
                        {job.department}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
                      <span className="flex items-center gap-1.5"><MapPin size={12} />{job.location}</span>
                      <span className="flex items-center gap-1.5"><Clock size={12} />{job.type}</span>
                      <span className="flex items-center gap-1.5"><Briefcase size={12} />{job.experience}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <Link
                      to={`/careers/${job.id}`}
                      className="hidden sm:inline-flex items-center px-5 py-2 bg-[#4ADE80] text-black text-sm font-semibold rounded-full hover:bg-[#22C55E] transition-colors duration-200 whitespace-nowrap"
                    >
                      Apply Now
                    </Link>
                    <ChevronRight
                      size={18}
                      className={`text-slate-600 flex-shrink-0 transition-transform duration-300 ${selectedJob?.id === job.id ? 'rotate-90' : ''}`}
                    />
                  </div>
                </div>

                {/* Mobile apply */}
                <div className="px-6 pb-4 sm:hidden">
                  <Link
                    to={`/careers/${job.id}`}
                    className="px-5 py-2 bg-[#4ADE80] text-black text-sm font-semibold rounded-full hover:bg-[#22C55E] transition-colors duration-200 inline-flex"
                  >
                    Apply Now
                  </Link>
                </div>

                {/* Expandable details */}
                <AnimatePresence>
                  {selectedJob?.id === job.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-black/[0.06] px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <p className="text-slate-600 text-sm leading-relaxed mb-6">{job.description}</p>
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80] mb-3">Responsibilities</h4>
                          <ul className="space-y-2">
                            {job.responsibilities.map(r => (
                              <li key={r} className="flex items-start gap-2.5 text-sm text-slate-600">
                                <span className="w-1 h-1 rounded-full bg-[#4ADE80] mt-2 flex-shrink-0" />
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80] mb-3">Requirements</h4>
                          <ul className="space-y-2">
                            {job.requirements.map(r => (
                              <li key={r} className="flex items-start gap-2.5 text-sm text-slate-600">
                                <span className="w-1 h-1 rounded-full bg-black/20 mt-2 flex-shrink-0" />
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowApplyModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.22 }}
              className="w-full sm:max-w-lg bg-[#0d0d0d] rounded-t-3xl sm:rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4ADE80] mb-1">Applying for</p>
                  <h3 className="text-lg font-semibold text-white">{selectedJob?.title}</h3>
                </div>
                <button
                  onClick={() => setShowApplyModal(false)}
                  className="w-8 h-8 rounded-full border border-white/[0.1] hover:border-white/30 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="px-6 py-5 max-h-[75vh] overflow-y-auto">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-10"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#4ADE80]/10 border border-[#4ADE80]/20 flex items-center justify-center mb-5">
                      <CheckCircle2 size={28} className="text-[#4ADE80]" />
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-2">Application Submitted!</h4>
                    <p className="text-slate-400 text-sm mb-8 max-w-xs">
                      Thanks for applying! We'll review your application and get back to you within 5–7 business days.
                    </p>
                    <button
                      onClick={() => setShowApplyModal(false)}
                      className="px-6 py-2.5 rounded-full bg-[#4ADE80] text-black font-semibold text-sm hover:bg-[#22C55E] transition-colors"
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                        <AlertCircle size={14} className="flex-shrink-0" /> {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                          Full Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-black border border-white/[0.1] rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#4ADE80]/50 transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                          Email <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-black border border-white/[0.1] rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#4ADE80]/50 transition-colors"
                          placeholder="john@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">Phone</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-black border border-white/[0.1] rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#4ADE80]/50 transition-colors"
                          placeholder="+91 00000 00000"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">LinkedIn</label>
                        <input
                          type="url"
                          value={form.linkedin}
                          onChange={e => setForm(f => ({ ...f, linkedin: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-black border border-white/[0.1] rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#4ADE80]/50 transition-colors"
                          placeholder="linkedin.com/in/..."
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5">
                        Cover Letter <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.coverLetter}
                        onChange={e => setForm(f => ({ ...f, coverLetter: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-black border border-white/[0.1] rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#4ADE80]/50 transition-colors resize-none"
                        placeholder="Tell us why you're a great fit for this role..."
                      />
                    </div>

                    <div className="flex items-center gap-3 p-4 rounded-lg border border-dashed border-white/[0.1] text-slate-500 text-sm">
                      <Upload size={15} className="flex-shrink-0" />
                      <span>Send your resume to{' '}
                        <a href="mailto:careers@odsaglobal.com" className="text-[#4ADE80] hover:underline">
                          careers@odsaglobal.com
                        </a>
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 rounded-full bg-[#4ADE80] text-black font-semibold text-sm hover:bg-[#22C55E] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {submitting ? <><Loader2 size={15} className="animate-spin" /> Submitting...</> : 'Submit Application'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  )
}
