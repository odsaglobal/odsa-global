import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

interface Stat {
  value: number
  suffix: string
  label: string
  description: string
  color: string
}

const stats: Stat[] = [
  {
    value: 500,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'Across 30+ industries worldwide',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    value: 200,
    suffix: '+',
    label: 'Happy Clients',
    description: 'Startups to Fortune 500',
    color: 'from-purple-400 to-pink-500',
  },
  {
    value: 10,
    suffix: 'M+',
    label: 'Tests Executed',
    description: 'Automated & manual combined',
    color: 'from-pink-400 to-rose-500',
  },
  {
    value: 99.9,
    suffix: '%',
    label: 'Uptime SLA',
    description: 'For cloud-hosted solutions',
    color: 'from-lime-400 to-green-500',
  },
]

function AnimatedCounter({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView) return
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    let step = 0
    const timer = setInterval(() => {
      step++
      current = Math.min(increment * step, value)
      setDisplay(parseFloat(current.toFixed(1)))
      if (step >= steps) clearInterval(timer)
    }, duration / steps)
    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref} className={`text-5xl sm:text-6xl font-black bg-gradient-to-br ${color} bg-clip-text text-transparent`}>
      {value % 1 === 0 ? Math.floor(display) : display.toFixed(1)}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="relative py-24 bg-gray-50 overflow-hidden border-y border-black/[0.06]">
      <div className="w-full px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4 inline-block">By the Numbers</span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-4 mb-4">
            Proven at{' '}
            <span className="gradient-text-alt">Scale</span>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white border border-black/[0.07] shadow-sm rounded-2xl p-6 text-center hover:shadow-md transition-all duration-300"
            >
              <div className="mb-3">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} color={stat.color} />
              </div>
              <div className="text-base font-bold text-gray-900 mb-1">{stat.label}</div>
              <div className="text-xs text-slate-500">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
