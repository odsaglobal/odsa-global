import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'VP Engineering',
    company: 'FinTech Innovations',
    avatar: 'SM',
    avatarColor: 'from-cyan-500 to-blue-600',
    rating: 5,
    text: "ODSA Global transformed our QA process entirely. Their test automation framework reduced our release cycle from 2 weeks to 3 days. The team is incredibly professional and deeply technical.",
  },
  {
    name: 'Raj Patel',
    role: 'CTO',
    company: 'CloudScale Systems',
    avatar: 'RP',
    avatarColor: 'from-purple-500 to-pink-600',
    rating: 5,
    text: "Their cloud migration expertise was exceptional. We moved our entire infrastructure to AWS with zero downtime. The performance testing phase alone caught 12 critical issues before go-live.",
  },
  {
    name: 'Emily Chen',
    role: 'Head of Product',
    company: 'RetailTech Corp',
    avatar: 'EC',
    avatarColor: 'from-pink-500 to-rose-600',
    rating: 5,
    text: "The security testing team uncovered vulnerabilities we had no idea existed. Their OWASP compliance audit was thorough and their remediation guidance was practical and immediately actionable.",
  },
  {
    name: 'Marcus Johnson',
    role: 'Lead Architect',
    company: 'HealthData Pro',
    avatar: 'MJ',
    avatarColor: 'from-lime-500 to-green-600',
    rating: 5,
    text: "ODSA Global built our entire microservices platform from scratch. Clean code, well-documented, fully tested. Six months in and we've had zero production incidents. Absolutely world-class.",
  },
  {
    name: 'Priya Sharma',
    role: 'Director of QA',
    company: 'InsureTech Ltd',
    avatar: 'PS',
    avatarColor: 'from-indigo-500 to-cyan-600',
    rating: 5,
    text: "Performance testing was always a bottleneck for us. ODSA set up a JMeter + Grafana monitoring stack that now runs automatically on every PR. Our confidence in releases has never been higher.",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const getIndex = (offset: number) => (current + offset + testimonials.length) % testimonials.length

  return (
    <section id="testimonials" className="relative py-28 bg-navy-800 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-lime/30 to-transparent" />
      <div className="orb w-[600px] h-[400px] bg-brand-pink/8 bottom-0 left-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="w-full px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-4 mb-4">
            Trusted by{' '}
            <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Don't take our word for it — hear from the teams who've shipped better software with us.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-3xl p-8 sm:p-12 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-8 right-8 text-white/5">
                <Quote size={80} />
              </div>

              <div className="relative z-10">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-lg sm:text-xl text-slate-200 leading-relaxed mb-8 font-light">
                  "{testimonials[current].text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].avatarColor} flex items-center justify-center text-sm font-bold text-white flex-shrink-0`}
                  >
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonials[current].name}</div>
                    <div className="text-sm text-slate-400">
                      {testimonials[current].role} · {testimonials[current].company}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-xl glass-card border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-8 bg-gradient-to-r from-brand-cyan to-brand-purple'
                      : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-xl glass-card border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Mini cards below */}
        <div className="hidden lg:grid grid-cols-5 gap-3 mt-12">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setCurrent(i)}
              className={`glass-card rounded-xl p-4 text-left transition-all duration-300 ${
                i === current ? 'border border-brand-purple/40 bg-brand-purple/5' : 'border border-transparent hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-xs font-bold text-white`}>
                  {t.avatar}
                </div>
                <div className="text-xs font-medium text-white truncate">{t.name}</div>
              </div>
              <div className="text-xs text-slate-500 truncate">{t.company}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
