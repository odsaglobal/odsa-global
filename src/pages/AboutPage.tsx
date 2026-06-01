import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Globe, Target, Lightbulb, Users, Rocket, Heart, X, Linkedin } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHeader from '../components/PageHeader'

const team = [
  {
    name: 'Surya Kanta Dhal',
    role: 'Founder & CEO',
    photo: '',
    linkedin: 'https://linkedin.com',
    initials: 'SD',
    bio: 'Surya founded ODSAGlobal with a clear conviction: engineering quality should not be a luxury. With a background spanning software architecture, data engineering, and product strategy, he leads the company\'s vision of building software that organisations can bet their business on.',
    skills: ['Product Strategy', 'Software Architecture', 'Data Engineering', 'Team Leadership'],
  },
  {
    name: 'Dheeraj Vishwakarma',
    role: 'Chief Business Officer',
    photo: '',
    linkedin: 'https://linkedin.com',
    initials: 'DV',
    bio: 'Dheeraj drives revenue, partnerships, and growth across ODSAGlobal\'s two verticals. With deep experience in enterprise sales and strategic alliances, he ensures every client engagement starts with the right conversation and ends with lasting outcomes.',
    skills: ['Enterprise Sales', 'Strategic Partnerships', 'Business Development', 'Client Relations'],
  },
  {
    name: 'Ajib Parida',
    role: 'Chief Delivery & Innovation Officer',
    photo: '',
    linkedin: 'https://linkedin.com',
    initials: 'AP',
    bio: 'Ajib owns everything that ships. From engineering team culture to delivery frameworks, he brings rigour and velocity to every engagement. His focus on AI-first tooling and continuous improvement ensures ODSA clients consistently receive work that exceeds expectations.',
    skills: ['Delivery Management', 'DevOps & CI/CD', 'AI-First Engineering', 'Quality Assurance'],
  },
]

type TeamMember = typeof team[number]

const values = [
  { icon: Target, title: 'Mission-Driven', desc: 'Every product is in service of a clear goal — trustworthy data for businesses, and life-changing education for students.' },
  { icon: Lightbulb, title: 'First-Principles Thinking', desc: 'We question assumptions and build from the ground up when off-the-shelf solutions fall short.' },
  { icon: Users, title: 'People First', desc: 'Our team, our customers, and our students are not resources — they are the reason we exist.' },
  { icon: Globe, title: 'Built for India & Beyond', desc: 'Rooted in Bhubaneswar, operating globally — international quality standards, local sensitivity.' },
  { icon: Rocket, title: 'Bias for Action', desc: 'We ship fast, learn faster, and iterate relentlessly. Working software over polished presentations.' },
  { icon: Heart, title: 'Radical Transparency', desc: 'We share context openly, speak hard truths with care, and hold ourselves accountable.' },
]

export default function AboutPage() {
  const [selected, setSelected] = useState<TeamMember | null>(null)

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <PageHeader
        label="About Us"
        title="We build software that matters."
        subtitle="ODSAGlobal Pvt. Ltd. — headquartered in Bhubaneswar, Odisha. Two verticals, one obsession: products that work exactly as promised."
      />

      {/* Mission & Vision */}
      <section className="py-20 border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="section-label mb-4">Mission</p>
              <p className="text-2xl font-light text-gray-900 leading-relaxed">
                To empower data-driven organisations with the confidence of verified, trustworthy pipelines — and give every student the best possible shot at the future they deserve.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="section-label mb-4">Vision</p>
              <p className="text-2xl font-light text-gray-900 leading-relaxed">
                A world where teams never ship data they can't trust, and where geography is no longer a barrier to world-class education.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="section-label mb-3">Leadership</p>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">Meet the team.</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl overflow-hidden bg-white border border-black/[0.07] hover:border-[#4ADE80]/40 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Photo / monogram area */}
                <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center relative overflow-hidden">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    <span className="text-[120px] font-black leading-none text-gray-900/[0.05] select-none">
                      {member.initials}
                    </span>
                  )}
                </div>
                {/* Info */}
                <div className="p-6 border-t border-black/[0.06]">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-slate-500 text-sm mb-5">{member.role}</p>
                  <button
                    onClick={() => setSelected(member)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#4ADE80] hover:gap-3 transition-all duration-200"
                  >
                    View Profile <ArrowUpRight size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 border-t border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="section-label mb-3">What We Stand For</p>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">Our values.</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-black/[0.06]">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-white p-8 hover:bg-gray-50 transition-colors duration-200"
              >
                <v.icon size={20} className="text-[#4ADE80] mb-5" strokeWidth={1.5} />
                <h3 className="text-base font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-24 border-t border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="section-label mb-3">Careers</p>
              <h2 className="text-4xl sm:text-5xl font-light text-gray-900">Want to join the team?</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#4ADE80] text-black text-sm font-semibold rounded-full hover:bg-[#22C55E] transition-colors duration-200 whitespace-nowrap"
              >
                View Open Positions <ArrowUpRight size={15} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Team Member Modal ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              key="modal"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between p-8 pb-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {selected.photo ? (
                      <img src={selected.photo} alt={selected.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl font-black text-gray-900/20 select-none">{selected.initials}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">{selected.name}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">{selected.role}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-slate-500 hover:bg-gray-200 hover:text-gray-900 transition-colors flex-shrink-0"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Divider */}
              <div className="border-t border-black/[0.06] mx-8" />

              {/* Bio */}
              <div className="px-8 py-6">
                <p className="text-sm text-slate-600 leading-relaxed">{selected.bio}</p>
              </div>

              {/* Skills */}
              <div className="px-8 pb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Expertise</p>
                <div className="flex flex-wrap gap-2">
                  {selected.skills.map((skill) => (
                    <span key={skill} className="text-xs font-semibold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-black/[0.06] mx-8" />
              <div className="px-8 py-5 flex items-center justify-between">
                <a
                  href={selected.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#4ADE80] hover:gap-3 transition-all duration-200"
                >
                  <Linkedin size={13} /> LinkedIn Profile
                </a>
                <button
                  onClick={() => setSelected(null)}
                  className="text-xs text-slate-400 hover:text-gray-900 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  )
}
