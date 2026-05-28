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
    <div className="min-h-screen bg-navy-900">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-navy-900">
        <div
          className="absolute w-[700px] h-[700px] rounded-full blur-3xl -top-40 -left-20 pointer-events-none"
          style={{ background: product.glow.replace('0.12', '0.18') }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl top-0 right-0 opacity-60 pointer-events-none"
          style={{ background: product.glow }}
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
            className="flex items-center gap-2 text-xs text-slate-500 mb-10"
          >
            <Link to="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-slate-400">{product.name}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Left: text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shadow-xl`}
                >
                  <product.icon size={22} className="text-white" strokeWidth={1.8} />
                </div>
                <span
                  className={`px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r ${product.gradient} bg-opacity-10 text-white border border-white/10`}
                >
                  {product.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.02] mb-5">
                {product.name}
              </h1>
              <p className={`text-lg font-semibold ${product.textColor} mb-4`}>{product.tagline}</p>
              <p className="text-base text-slate-400 leading-relaxed max-w-xl mb-8">
                {product.longDescription}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/#contact" className="btn-primary flex items-center gap-2">
                  Get Early Access <ArrowUpRight size={16} />
                </Link>
                <Link to="/#contact" className="btn-outline flex items-center gap-2">
                  Request Demo
                </Link>
              </div>
            </motion.div>

            {/* Right: hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div
                className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                style={{ boxShadow: `0 0 60px ${product.glow}` }}
              >
                <img
                  src={product.heroImage}
                  alt={`${product.name} dashboard`}
                  className="w-full h-auto"
                />
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${product.gradient}`}
                />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="hidden sm:block absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 border border-white/10 shadow-xl text-center"
              >
                <p className={`text-xl font-black ${product.textColor}`}>{product.stats[0].value}</p>
                <p className="text-[10px] text-slate-500">{product.stats[0].label}</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="py-10 bg-navy-800 border-y border-white/5">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {product.stats.map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <p className={`text-4xl font-black ${product.textColor} mb-1`}>{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 bg-navy-900">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4 inline-block">Features</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-4">
              Everything You <span className="gradient-text">Need</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`bg-navy-800 border border-white/[0.07] hover:${product.borderColor} rounded-2xl p-6 transition-all duration-300 group`}
              >
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <f.icon size={18} className="text-white" strokeWidth={1.8} />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-24 bg-navy-800">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent" />
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4 inline-block">How It Works</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-4">
              Up and Running <span className="gradient-text">in Minutes</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {product.howItWorks.map((step, i) => (
              <motion.div
                key={step.step}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative flex flex-col items-start gap-4"
              >
                {i < product.howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-14 w-full h-px bg-gradient-to-r from-white/10 to-transparent" />
                )}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shadow-lg flex-shrink-0`}
                >
                  <span className="text-white font-black text-sm font-mono">{step.step}</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1.5">{step.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integrations ── */}
      <section className="py-20 bg-navy-900">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Integrates with your stack</p>
            <div className="flex flex-wrap justify-center gap-3">
              {product.integrations.map((name, i) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="px-4 py-2 text-sm font-semibold text-slate-300 bg-navy-800 border border-white/8 rounded-xl hover:border-white/20 transition-colors"
                >
                  {name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="py-24 bg-navy-800">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/15 to-transparent" />
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4 inline-block">Pricing</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mt-4">
              Simple, <span className="gradient-text">Transparent</span> Pricing
            </h2>
            <p className="text-slate-400 mt-3 text-sm">No hidden fees. Cancel anytime.</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {product.pricing.map((tier, i) => (
              <motion.div
                key={tier.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`relative flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 ${
                  tier.highlighted
                    ? `border-transparent shadow-2xl`
                    : 'border-white/[0.07] bg-navy-900'
                }`}
                style={tier.highlighted ? { boxShadow: `0 0 40px ${product.glow}` } : {}}
              >
                {tier.highlighted && (
                  <>
                    <div className={`absolute inset-0 bg-gradient-to-b ${product.gradient} opacity-[0.06] pointer-events-none`} />
                    <div className={`absolute inset-0 border rounded-2xl border-transparent bg-gradient-to-b ${product.gradient} opacity-20`}
                      style={{ WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'destination-out' }}
                    />
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className={`flex items-center gap-1 px-3 py-1 text-[10px] font-bold rounded-full bg-gradient-to-r ${product.gradient} text-white shadow-lg`}>
                        <Sparkles size={10} /> Most Popular
                      </span>
                    </div>
                  </>
                )}

                <div className={`relative p-6 flex flex-col flex-1 ${tier.highlighted ? 'bg-navy-900/80' : ''}`}>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">{tier.name}</p>
                  <div className="mb-1">
                    <span className={`text-4xl font-black ${tier.highlighted ? product.textColor : 'text-white'}`}>{tier.price}</span>
                    {tier.price !== 'Custom' && (
                      <span className="text-sm text-slate-500 ml-1">{tier.period}</span>
                    )}
                  </div>
                  {tier.price === 'Custom' && (
                    <p className="text-sm text-slate-500 mb-3">{tier.period}</p>
                  )}
                  <p className="text-xs text-slate-500 mb-5">{tier.desc}</p>

                  <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-slate-300">
                        <Check size={14} className={`${tier.highlighted ? product.textColor : 'text-slate-500'} flex-shrink-0 mt-0.5`} />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/#contact"
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                      tier.highlighted
                        ? `bg-gradient-to-r ${product.gradient} text-white hover:opacity-90 shadow-lg`
                        : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {tier.cta} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Other product ── */}
      {otherProduct && (
        <section className="py-16 bg-navy-900">
          <div className="w-full px-6 lg:px-12 xl:px-20">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">Also from ODSA Global</p>
            <Link
              to={`/products/${otherProduct.slug}`}
              className={`group flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 bg-navy-800 border border-white/[0.07] hover:${otherProduct.borderColor} rounded-2xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${otherProduct.gradient} flex items-center justify-center shadow-xl flex-shrink-0`}
              >
                <otherProduct.icon size={24} className="text-white" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-black text-white">{otherProduct.name}</h3>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full text-white bg-gradient-to-r ${otherProduct.gradient}`}>
                    {otherProduct.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-400">{otherProduct.description}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
                  {otherProduct.features.slice(0, 3).map((f) => (
                    <li key={f.title} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <CheckCircle2 size={11} className={otherProduct.textColor} />
                      {f.title}
                    </li>
                  ))}
                </ul>
              </div>
              <span className={`flex items-center gap-1 text-sm font-bold ${otherProduct.textColor} flex-shrink-0`}>
                Explore <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-20 bg-navy-800">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Ready to try{' '}
              <span className="gradient-text">{product.name}?</span>
            </h2>
            <p className="text-slate-400 mb-8 text-sm">
              Get in touch and we'll set up a personalised demo for your team.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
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
