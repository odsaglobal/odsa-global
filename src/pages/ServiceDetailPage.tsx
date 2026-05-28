import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Package,
  ChevronRight,
  ArrowLeft,
  Wrench,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { services } from '../data/services'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 },
  }),
}

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const service = services.find((s) => s.slug === slug)

  if (!service) return <Navigate to="/" replace />

  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 3)

  return (
    <div className="min-h-screen bg-navy-900">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-0 overflow-hidden bg-navy-900">
        {/* Background glows */}
        <div
          className="absolute w-[700px] h-[700px] rounded-full blur-3xl -top-40 -left-40 pointer-events-none"
          style={{ background: service.glow }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl top-0 right-0 opacity-50 pointer-events-none"
          style={{ background: service.glow }}
        />
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative w-full px-6 lg:px-12 xl:px-20">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-xs text-slate-500 mb-8"
          >
            <Link to="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-slate-400">{service.title}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-end pb-0">
            {/* Left: text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.accentGradient} flex items-center justify-center shadow-xl`}
                  >
                    <service.icon size={22} className="text-white" strokeWidth={1.8} />
                  </div>
                  <span className={`text-sm font-semibold ${service.iconColor}`}>{service.subtitle}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.04] mb-5">
                  {service.title}
                </h1>
                <p className="text-lg text-slate-400 leading-relaxed max-w-xl mb-8">
                  {service.longDescription}
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link to="/#contact" className="btn-primary flex items-center gap-2">
                    Start a Project <ArrowUpRight size={16} />
                  </Link>
                  <Link
                    to="/#services"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowLeft size={15} /> All Services
                  </Link>
                </div>
              </motion.div>

              {/* Highlights row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="flex flex-wrap gap-8 mt-12 pt-10 border-t border-white/5"
              >
                {service.highlights.map((h) => (
                  <div key={h.label}>
                    <p className={`text-3xl font-black ${service.iconColor}`}>{h.value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{h.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div
                className={`relative rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-72 lg:h-96 object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, ${service.glow.replace('0.15', '0.5')}, transparent 60%)`,
                  }}
                />
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.accentGradient}`}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="py-20 bg-navy-800">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/25 to-transparent" />
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Left column: benefits + tools */}
            <div className="lg:col-span-2 flex flex-col gap-10">
              {/* What's included */}
              <motion.div
                variants={fadeUp}
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-black text-white mb-6">What's Included</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map((b, i) => (
                    <motion.li
                      key={b}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="flex items-start gap-3 p-4 bg-navy-900 border border-white/[0.06] rounded-xl"
                    >
                      <CheckCircle2 size={16} className={`${service.iconColor} flex-shrink-0 mt-0.5`} />
                      <span className="text-sm text-slate-300">{b}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Tools & Technologies */}
              <motion.div
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-black text-white mb-2 flex items-center gap-2">
                  <Wrench size={20} className={service.iconColor} />
                  Tools & Technologies
                </h2>
                <p className="text-sm text-slate-500 mb-5">The industry-leading stack we use to deliver this service.</p>
                <div className="flex flex-wrap gap-2.5">
                  {service.tags.map((t) => (
                    <span
                      key={t}
                      className={`px-3.5 py-1.5 text-sm font-mono font-medium rounded-xl bg-white/[0.04] border border-white/8 text-slate-300 hover:border-white/20 transition-colors`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right column: deliverables card */}
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:sticky lg:top-28 self-start"
            >
              <div
                className={`bg-navy-900 border border-white/[0.08] rounded-2xl overflow-hidden`}
                style={{ boxShadow: `0 0 40px ${service.glow}` }}
              >
                <div className={`h-1 bg-gradient-to-r ${service.accentGradient}`} />
                <div className="p-6 flex flex-col gap-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                      <Package size={12} /> What You Get
                    </p>
                    <ul className="flex flex-col gap-2.5">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-sm text-slate-300">
                          <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.accentGradient} flex-shrink-0`} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/5 pt-5">
                    <p className="text-xs text-slate-500 mb-3">Typical engagement</p>
                    <div className="grid grid-cols-2 gap-2 text-center mb-4">
                      <div className="bg-white/[0.04] rounded-xl p-3">
                        <p className={`text-lg font-black ${service.iconColor}`}>2–4 wks</p>
                        <p className="text-[11px] text-slate-500">Discovery & Setup</p>
                      </div>
                      <div className="bg-white/[0.04] rounded-xl p-3">
                        <p className={`text-lg font-black ${service.iconColor}`}>24h</p>
                        <p className="text-[11px] text-slate-500">Response Time</p>
                      </div>
                    </div>
                    <Link to="/#contact" className="btn-primary w-full flex items-center justify-center gap-2 text-sm py-3">
                      Get a Free Quote <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Approach ── */}
      <section className="py-20 bg-navy-900">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="section-tag mb-4 inline-block">How We Work</span>
            <h2 className="text-4xl font-black text-white mt-4">
              Our <span className="gradient-text">{service.title}</span> Approach
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-8 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {service.process.map((p, i) => (
                <motion.div
                  key={p.step}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="relative flex flex-col gap-3"
                >
                  {/* Step number bubble */}
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.accentGradient} flex items-center justify-center shadow-lg flex-shrink-0`}
                  >
                    <span className="text-white font-black text-sm font-mono">{p.step}</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1.5">{p.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Other Services ── */}
      <section className="py-20 bg-navy-800">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/15 to-transparent" />
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-black text-white">
              Explore <span className="gradient-text">Other Services</span>
            </h2>
            <Link
              to="/#services"
              className="flex items-center gap-1 text-sm font-semibold text-brand-cyan hover:text-cyan-300 transition-colors"
            >
              View all <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.map((s, i) => (
              <motion.div
                key={s.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Link
                  to={`/services/${s.slug}`}
                  className={`group block bg-navy-900 border border-white/[0.07] ${s.borderHover} rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-navy-900 to-transparent" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className={`w-7 h-7 rounded-lg bg-gradient-to-br ${s.accentGradient} flex items-center justify-center`}
                      >
                        <s.icon size={13} className="text-white" />
                      </div>
                      <h3 className="text-sm font-bold text-white">{s.title}</h3>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{s.description}</p>
                    <p className={`flex items-center gap-1 mt-3 text-xs font-semibold ${s.iconColor}`}>
                      Learn more <ArrowUpRight size={12} />
                    </p>
                  </div>
                  <div
                    className={`h-[2px] bg-gradient-to-r ${s.accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-navy-900">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-4xl font-black text-white mb-4">
              Ready to get started with{' '}
              <span className="gradient-text">{service.title}?</span>
            </h2>
            <p className="text-slate-400 mb-8 text-sm">
              Tell us about your project and we'll respond within 24 hours.
            </p>
            <Link to="/#contact" className="btn-primary inline-flex items-center gap-2">
              Contact Us <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
