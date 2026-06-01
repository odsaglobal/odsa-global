import { motion } from 'framer-motion'

const clients = [
  { name: 'Acadedge',     logo: '/images/clients/acadedge-logo.webp' },
  { name: 'Phelomathean', logo: '/images/clients/phelomathean.png' },
  { name: 'Maladcartel',  logo: '/images/clients/maladcartel.png' },
  { name: 'AssertOne',    logo: '/images/clients/assertone-logo.png' },
]

const TRACK = [...clients, ...clients, ...clients]

const pillars = [
  {
    num: '01',
    title: 'We Embed',
    desc: 'We operate as an extension of your team — sharing context, cadence, and full accountability.',
  },
  {
    num: '02',
    title: 'We Build',
    desc: 'AI-first engineering with a bias for action. We ship fast, test hard, and iterate relentlessly.',
  },
  {
    num: '03',
    title: 'We Deliver',
    desc: 'Outcomes over outputs. Every engagement is measured by real-world impact, not just milestones.',
  },
]

export default function Clients() {
  return (
    <section id="clients" className="bg-white overflow-hidden">

      {/* ── Clients section ── */}
      <div className="w-full px-6 lg:px-12 xl:px-20 pt-24 pb-20 border-b border-black/[0.06]">

        {/* Top row: headline + intro text */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-tag mb-4 inline-block">Who We Work With</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-4 mb-4">
              Our{' '}
              <span className="gradient-text">Clients.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:pb-3"
          >
            <p className="text-base text-slate-600 leading-relaxed mb-4">
              We don't hand off deliverables — we embed with your team. We learn your goals, remove your blockers, and bring an AI-first mindset that turns complex challenges into lasting competitive advantages.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              From early-stage products to enterprise-scale platforms, every engagement is built on transparency, craft, and a relentless commitment to outcomes that matter.
            </p>
          </motion.div>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-black/[0.06] rounded-2xl overflow-hidden mb-20">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white p-8 hover:bg-gray-50 transition-colors duration-200 group"
            >
              <span className="text-xs font-black font-mono gradient-text block mb-4">{p.num}</span>
              <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:gradient-text transition-all duration-300">{p.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Logo carousel ── */}
      <div className="relative flex items-stretch overflow-hidden bg-black" style={{ height: '110px' }}>

        {/* Left label */}
        <div className="flex-shrink-0 flex items-center px-8 lg:px-14 border-r border-white/10 bg-black z-10">
          <span className="text-white font-black text-lg tracking-tight whitespace-nowrap">Our Clients</span>
        </div>

        {/* Scrolling track */}
        <div className="relative flex-1 overflow-hidden flex items-center">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="marquee-track flex gap-20 items-center" style={{ width: 'max-content' }}>
            {TRACK.map((c, i) => (
              <div
                key={i}
                className="flex items-center flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity duration-300"
              >
                {c.logo ? (
                  <img
                    src={c.logo}
                    alt={c.name}
                    className="h-16 w-auto object-contain brightness-0 invert"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                ) : (
                  <span className="text-white font-bold text-xl tracking-tight">{c.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}

