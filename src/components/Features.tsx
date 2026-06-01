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
    <section id="features" className="relative py-28 bg-white overflow-hidden">

      <div className="w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left - text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-tag mb-4 inline-block">Why ODSA Global</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6 mt-4">
              Engineering That
              <br />
              <span className="gradient-text-alt">Never Compromises</span>
            </h2>
            <p className="text-base text-slate-600 mb-10 leading-relaxed">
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
                  className="flex items-start gap-3 p-4 bg-white border border-black/[0.06] shadow-sm rounded-xl hover:bg-gray-50 transition-colors duration-300 group"
                >
                  <div className={`mt-0.5 flex-shrink-0 ${feature.color} group-hover:scale-110 transition-transform duration-200`}>
                    <feature.icon size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-1">{feature.title}</div>
                    <div className="text-xs text-slate-600 leading-relaxed">{feature.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <img
              src="/images/why-odsl.png"
              alt="Why ODSA Global"
              className="w-full h-auto"
              style={{ transform: 'scale(1.05)' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
