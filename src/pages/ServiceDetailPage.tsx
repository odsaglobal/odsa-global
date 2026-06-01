import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Package,
  ChevronRight,
  Wrench,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHeader from '../components/PageHeader'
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
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero ── */}
      <PageHeader
        label={service.subtitle}
        title={service.title}
        subtitle={service.longDescription}
      />

      {/* ── Image + highlights + CTA ── */}
      <section className="border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20 py-16">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Left: highlights + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Stats */}
              <div className="flex flex-wrap gap-10 mb-10">
                {service.highlights.map((h) => (
                  <div key={h.label}>
                    <p className={`text-4xl font-black ${service.iconColor}`}>{h.value}</p>
                    <p className="text-xs text-slate-500 mt-1">{h.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/#contact" className="btn-primary flex items-center gap-2">
                  Start a Project <ArrowUpRight size={16} />
                </Link>
                <Link
                  to="/#services"
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-gray-900 transition-colors"
                >
                  <ChevronRight size={14} className="rotate-180" /> All Services
                </Link>
              </div>
            </motion.div>

            {/* Right: image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden border border-black/[0.08] shadow-sm"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-72 lg:h-80 object-cover object-top"
              />
              <div className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${service.accentGradient}`} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── What's Included + Deliverables ── */}
      <section className="border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20 py-20">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Left: benefits + tools */}
            <div className="lg:col-span-2 flex flex-col gap-12">

              {/* What's included */}
              <motion.div
                variants={fadeUp} custom={0}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
              >
                <span className="section-tag mb-4 inline-block">What's Included</span>
                <h2 className="text-3xl font-black text-gray-900 mt-4 mb-7">
                  Everything you need to <span className="gradient-text">succeed</span>
                </h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map((b, i) => (
                    <motion.li
                      key={b}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="flex items-start gap-3 p-4 bg-white border border-black/[0.06] rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <CheckCircle2 size={15} className={`${service.iconColor} flex-shrink-0 mt-0.5`} />
                      <span className="text-sm text-slate-600">{b}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Tools */}
              <motion.div
                variants={fadeUp} custom={1}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Wrench size={17} className={service.iconColor} />
                  <h2 className="text-xl font-black text-gray-900">Tools & Technologies</h2>
                </div>
                <p className="text-sm text-slate-500 mb-5">The industry-leading stack we use to deliver this service.</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((t) => (
                    <span key={t} className="px-3 py-1.5 text-xs font-mono font-semibold text-white bg-black rounded-lg">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: deliverables card */}
            <motion.div
              variants={fadeUp} custom={0}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="lg:sticky lg:top-28 self-start"
            >
              <div className="bg-white border border-black/[0.08] rounded-2xl overflow-hidden shadow-sm">
                <div className={`h-1 bg-gradient-to-r ${service.accentGradient}`} />
                <div className="p-6 flex flex-col gap-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">
                      <Package size={12} /> What You Get
                    </p>
                    <ul className="flex flex-col gap-2.5">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-sm text-slate-600">
                          <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.accentGradient} flex-shrink-0`} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-black/[0.06] pt-5">
                    <p className="text-xs text-slate-500 mb-3">Typical engagement</p>
                    <div className="grid grid-cols-2 gap-2 text-center mb-5">
                      <div className="bg-gray-50 rounded-xl p-3">
                        <p className={`text-lg font-black ${service.iconColor}`}>2–4 wks</p>
                        <p className="text-[11px] text-slate-500">Discovery & Setup</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-3">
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
      <section className="py-20 bg-gray-50 border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="section-tag mb-4 inline-block">How We Work</span>
            <h2 className="text-4xl font-black text-gray-900 mt-4">
              Our <span className="gradient-text">{service.title}</span> approach
            </h2>
          </motion.div>

          <div className="relative">
            <div className="hidden lg:block absolute top-7 left-7 right-7 h-px bg-black/[0.08]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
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
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.accentGradient} flex items-center justify-center shadow-md flex-shrink-0`}>
                    <span className="text-white font-black text-sm font-mono">{p.step}</span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900">{p.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Other Services ── */}
      <section className="py-20 bg-white border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-black text-gray-900">
              Explore <span className="gradient-text">other services</span>
            </h2>
            <Link to="/#services" className="flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-gray-900 transition-colors">
              View all <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.map((s, i) => (
              <motion.div key={s.id} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group block bg-white border border-black/[0.07] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${s.accentGradient} flex items-center justify-center flex-shrink-0`}>
                        <s.icon size={11} className="text-white" />
                      </div>
                      <h3 className="text-sm font-bold text-gray-900">{s.title}</h3>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{s.description}</p>
                    <p className={`flex items-center gap-1 mt-3 text-xs font-semibold ${s.iconColor}`}>
                      Learn more <ArrowUpRight size={11} />
                    </p>
                  </div>
                  <div className={`h-[2px] bg-gradient-to-r ${s.accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-gray-50">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <span className="section-tag mb-6 inline-block">Get Started</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-4 mb-4">
              Ready to start with{' '}
              <span className="gradient-text">{service.title}?</span>
            </h2>
            <p className="text-slate-600 mb-8 text-base">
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

