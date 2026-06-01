import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Check,
  Sparkles,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import PageHeader from '../components/PageHeader'
import Footer from '../components/Footer'
import { products } from '../data/products'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 },
  }),
}

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = products.find((p) => p.slug === slug)

  if (!product) return <Navigate to="/" replace />

  const otherProduct = products.find((p) => p.slug !== slug)

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* ── Hero ── */}
      <PageHeader label={product.badge} title={product.name} subtitle={product.tagline} />

      <section className="border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20 py-16">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-slate-600 text-lg leading-relaxed mb-8">{product.longDescription}</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/#contact" className="btn-primary flex items-center gap-2">
                  Get Early Access <ArrowUpRight size={16} />
                </Link>
                <Link to="/#contact" className="btn-outline flex items-center gap-2">
                  Request Demo
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden border border-black/[0.08] shadow-sm"
            >
              <img src={product.heroImage} alt={`${product.name} dashboard`} className="w-full h-auto" />
              <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${product.gradient}`} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-b border-black/[0.06] bg-gray-50">
        <div className="w-full px-6 lg:px-12 xl:px-20 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-black/[0.06] rounded-2xl overflow-hidden">
            {product.stats.map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-gray-50 px-8 py-8 text-center"
              >
                <p className="text-4xl font-black gradient-text mb-2">{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="section-tag mb-4 inline-block">Features</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-4">
              Everything you <span className="gradient-text">need</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-black/[0.06] rounded-2xl overflow-hidden">
            {product.features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white p-7 group hover:bg-gray-50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-4`}>
                  <f.icon size={17} className="text-white" strokeWidth={1.8} />
                </div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="border-b border-black/[0.06] bg-gray-50">
        <div className="w-full px-6 lg:px-12 xl:px-20 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="section-tag mb-4 inline-block">How It Works</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-4">
              Up and running <span className="gradient-text">in minutes</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {product.howItWorks.map((step, i) => (
              <motion.div
                key={step.step}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col gap-4"
              >
                <span className="text-xs font-black font-mono gradient-text">{step.step}</span>
                <h3 className="text-sm font-bold text-gray-900">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integrations ── */}
      <section className="border-b border-black/[0.06]">
        <div className="w-full px-6 lg:px-12 xl:px-20 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Integrates with your stack</p>
            <div className="flex flex-wrap gap-3">
              {product.integrations.map((name, i) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 border border-black/[0.08] rounded-xl hover:border-black/20 hover:text-gray-900 transition-colors"
                >
                  {name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="border-b border-black/[0.06] bg-white">
        <div className="w-full px-6 lg:px-12 xl:px-20 py-24">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
          >
            <div>
              <span className="section-tag mb-4 inline-block">Pricing</span>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-4 leading-tight">
                Simple, <span className="gradient-text">transparent</span> pricing
              </h2>
            </div>
            <p className="text-slate-500 text-sm pb-1">No hidden fees. Cancel anytime.</p>
          </motion.div>

          {/* Cards */}
          <div className="grid sm:grid-cols-3 gap-0 rounded-2xl overflow-hidden border border-black/[0.08] shadow-sm">
            {product.pricing.map((tier, i) => (
              <motion.div
                key={tier.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`relative flex flex-col p-8 transition-all duration-300 ${
                  tier.highlighted
                    ? 'bg-gray-900 text-white'
                    : 'bg-white'
                } ${i < product.pricing.length - 1 ? 'border-r border-black/[0.08]' : ''}`}
              >
                {/* Top accent line */}
                <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${product.gradient} ${tier.highlighted ? 'opacity-100' : 'opacity-30'}`} />

                {tier.highlighted && (
                  <span className={`self-start flex items-center gap-1 px-3 py-1 mb-5 text-[10px] font-bold rounded-full bg-gradient-to-r ${product.gradient} text-white`}>
                    <Sparkles size={9} /> Most Popular
                  </span>
                )}

                {/* Tier name */}
                <p className={`text-xs font-black uppercase tracking-widest mb-5 ${tier.highlighted ? 'text-white/50' : 'text-slate-400'}`}>
                  {tier.name}
                </p>

                {/* Price */}
                <div className="mb-1 flex items-end gap-1.5">
                  <span className={`text-5xl font-black leading-none ${tier.highlighted ? 'text-white' : 'gradient-text'}`}>
                    {tier.price}
                  </span>
                  {tier.price !== 'Custom' && (
                    <span className={`text-sm mb-1 ${tier.highlighted ? 'text-white/40' : 'text-slate-400'}`}>
                      {tier.period}
                    </span>
                  )}
                </div>
                {tier.price === 'Custom' && (
                  <p className={`text-sm mb-1 ${tier.highlighted ? 'text-white/40' : 'text-slate-400'}`}>{tier.period}</p>
                )}

                <p className={`text-xs leading-relaxed mb-7 mt-2 ${tier.highlighted ? 'text-white/60' : 'text-slate-500'}`}>
                  {tier.desc}
                </p>

                {/* Divider */}
                <div className={`h-px mb-6 ${tier.highlighted ? 'bg-white/10' : 'bg-black/[0.06]'}`} />

                {/* Features */}
                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className={`mt-[3px] w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${product.gradient}`}>
                        <Check size={9} className="text-white" strokeWidth={3} />
                      </span>
                      <span className={`text-sm ${tier.highlighted ? 'text-white/80' : 'text-slate-600'}`}>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  to="/#contact"
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                    tier.highlighted
                      ? `bg-gradient-to-r ${product.gradient} text-white hover:opacity-90 shadow-lg`
                      : 'border border-black/[0.1] text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {tier.cta} <ArrowUpRight size={13} />
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Other product ── */}
      {otherProduct && (
        <section className="border-b border-black/[0.06]">
          <div className="w-full px-6 lg:px-12 xl:px-20 py-16">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Also from ODSA Global</p>
            <Link
              to={`/products/${otherProduct.slug}`}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 border border-black/[0.07] hover:border-black/20 rounded-2xl transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${otherProduct.gradient} flex items-center justify-center flex-shrink-0`}>
                <otherProduct.icon size={20} className="text-white" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-black text-gray-900">{otherProduct.name}</h3>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full text-white bg-gradient-to-r ${otherProduct.gradient}`}>{otherProduct.badge}</span>
                </div>
                <p className="text-sm text-slate-600">{otherProduct.description}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
                  {otherProduct.features.slice(0, 3).map((f) => (
                    <li key={f.title} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <CheckCircle2 size={11} className="text-slate-500" />
                      {f.title}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="flex items-center gap-1 text-sm font-bold text-gray-900 flex-shrink-0">
                Explore <ArrowUpRight size={14} />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-20">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
              Ready to try <span className="gradient-text">{product.name}?</span>
            </h2>
            <p className="text-slate-600 mb-8 max-w-xl">
              Get in touch and we'll set up a personalised demo for your team.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/#contact" className="btn-primary flex items-center gap-2">
                Request a Demo <ArrowUpRight size={16} />
              </Link>
              <Link to="/#contact" className="btn-outline flex items-center gap-2">
                Talk to Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}


