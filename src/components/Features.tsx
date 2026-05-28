import { motion } from 'framer-motion'
import { CheckCircle2, Layers, Globe2, Users2, Timer, Award } from 'lucide-react'

const features = [
  {
    icon: CheckCircle2,
    title: 'Quality by Design',
    description: 'Every deliverable is tested at multiple levels — unit, integration, E2E, performance, and security.',
    color: 'text-brand-cyan',
  },
  {
    icon: Layers,
    title: 'Full-Stack Expertise',
    description: 'Frontend, backend, mobile, cloud — our engineers own the entire stack with deep domain knowledge.',
    color: 'text-brand-purple',
  },
  {
    icon: Globe2,
    title: 'Global Delivery Model',
    description: 'Distributed teams across time zones ensure round-the-clock velocity with zero compromise on quality.',
    color: 'text-brand-pink',
  },
  {
    icon: Users2,
    title: 'Dedicated Teams',
    description: 'Embedded squads that work as extensions of your in-house team — agile, aligned, and accountable.',
    color: 'text-lime-400',
  },
  {
    icon: Timer,
    title: 'Rapid Time-to-Market',
    description: 'Accelerated sprints backed by automation frameworks that cut QA cycles by up to 70%.',
    color: 'text-orange-400',
  },
  {
    icon: Award,
    title: 'Certified Professionals',
    description: 'ISTQB, AWS, Azure, GCP certified engineers ensuring best-practice implementation at every stage.',
    color: 'text-indigo-400',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-28 bg-navy-900 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-pink/30 to-transparent" />
      <div className="orb w-[500px] h-[500px] bg-brand-purple/10 top-1/2 -translate-y-1/2 -left-48 pointer-events-none" />

      <div className="w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left - text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-tag mb-6">Why ODSA Global</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 mt-4">
              Engineering That
              <br />
              <span className="gradient-text-alt">Never Compromises</span>
            </h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              We bring together deep technical expertise, battle-tested methodologies,
              and a relentless focus on outcomes to deliver solutions that scale with your ambitions.
            </p>

            {/* Feature list */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex items-start gap-3 p-4 glass-card rounded-xl hover:bg-white/[0.06] transition-colors duration-300 group"
                >
                  <div className={`mt-0.5 flex-shrink-0 ${feature.color} group-hover:scale-110 transition-transform duration-200`}>
                    <feature.icon size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white mb-1">{feature.title}</div>
                    <div className="text-xs text-slate-500 leading-relaxed">{feature.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative"
          >
            {/* Code-style card */}
            <div className="relative glass-card rounded-2xl overflow-hidden shadow-2xl border border-white/8">
              {/* Terminal top bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8 bg-white/[0.02]">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs font-mono text-slate-500">odsa-test-runner.sh</span>
              </div>

              <div className="p-6 font-mono text-sm space-y-2">
                {[
                  { color: 'text-slate-500', text: '# ODSA Global Test Pipeline' },
                  { color: 'text-brand-cyan', text: '$ odsa run --suite full' },
                  { color: 'text-slate-400', text: '' },
                  { color: 'text-lime-400', text: '✓ Performance tests    [2.1s]' },
                  { color: 'text-lime-400', text: '✓ Security audit       [1.8s]' },
                  { color: 'text-lime-400', text: '✓ Automation suite     [4.2s]' },
                  { color: 'text-lime-400', text: '✓ API contracts        [0.9s]' },
                  { color: 'text-lime-400', text: '✓ Load testing         [3.5s]' },
                  { color: 'text-slate-400', text: '' },
                  { color: 'text-white', text: '━━━━━━━━━━━━━━━━━━━━━━━━' },
                  { color: 'text-lime-400', text: '✓ All 247 tests passed' },
                  { color: 'text-slate-400', text: 'Coverage: 94.7% · Time: 12.5s' },
                  { color: 'text-brand-purple', text: '→ Ready to deploy 🚀' },
                ].map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.06 }}
                    className={`${line.color} leading-relaxed`}
                  >
                    {line.text || '\u00A0'}
                  </motion.div>
                ))}

                {/* Blinking cursor */}
                <motion.div
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-brand-cyan ml-1 align-middle"
                />
              </div>
            </div>

            {/* Floating metric cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="hidden lg:block absolute -bottom-6 -right-6 glass rounded-xl p-4 shadow-xl border border-white/10"
            >
              <div className="text-2xl font-black gradient-text">94.7%</div>
              <div className="text-xs text-slate-400">Test Coverage</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="hidden lg:block absolute -top-6 -left-6 glass rounded-xl p-4 shadow-xl border border-white/10"
            >
              <div className="text-2xl font-black text-lime-400">12.5s</div>
              <div className="text-xs text-slate-400">Pipeline Runtime</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
