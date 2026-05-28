import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

const LINES = [
  'Building Digital Solutions. Empowering Businesses. Driving Growth.',
  'From performance testing to cloud infrastructure — we engineer excellence at every layer.',
]

const FULL_TEXT = LINES.join(' ')

function useTypewriter(text: string, speed = 30, pauseAfter = 2000) {
  const [count, setCount] = useState(0)
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    if (typing) {
      if (count < text.length) {
        const t = setTimeout(() => setCount((c) => c + 1), speed)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => {
          setCount(0)
          setTyping(true)
        }, pauseAfter)
        return () => clearTimeout(t)
      }
    }
  }, [count, typing, text, speed, pauseAfter])

  return count
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const typedCount = useTypewriter(FULL_TEXT, 30, 2200)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string }[] = []
    const colors = ['#06B6D4', '#8B5CF6', '#EC4899', '#84CC16', '#6366F1']

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.6 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.opacity
        ctx.fill()

        // Draw connections
        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = p.color
            ctx.globalAlpha = (1 - dist / 120) * 0.15
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      ctx.globalAlpha = 1
      animId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <section className="relative w-full h-screen overflow-hidden bg-navy-900">

      {/* ── Banner: fits full width AND height, no cropping ── */}
      <img
        src="/hero-banner.png"
        alt="ODSA Global hero"
        className="absolute inset-0 w-full h-full object-contain object-center"
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />

      {/* Overlays sit on top of the image */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/75 via-navy-900/50 to-navy-900/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/80 via-transparent to-transparent" />

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.45 }}
      />

      {/* Glow orbs */}
      <div className="orb w-[500px] h-[500px] bg-brand-purple/20 top-0 right-0" />
      <div className="orb w-[350px] h-[350px] bg-brand-cyan/15 bottom-0 left-0" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── Content overlay, centred vertically over the banner ── */}
      <div className="absolute inset-0 flex items-start z-10 pt-[5.5rem] sm:pt-28 lg:pt-32">
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="max-w-3xl flex flex-col gap-6 lg:gap-8">

            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="section-tag">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                INNOVATE · DEVELOP · DELIVER
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight">
                <span className="text-white">Build Once.</span>
                <br />
                <span className="gradient-text">Scale Globally.</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-base sm:text-lg leading-relaxed max-w-xl space-y-1"
            >
              {LINES.map((line, li) => {
                const lineStart = LINES.slice(0, li).join(' ').length + (li > 0 ? 1 : 0)
                return (
                  <p key={li}>
                    {line.split('').map((char, ci) => {
                      const globalIndex = lineStart + ci
                      const isTyped = globalIndex < typedCount
                      const isCursor = globalIndex === typedCount
                      return (
                        <span key={ci}>
                          <span className={`transition-colors duration-100 ${isTyped ? (li === 0 ? 'text-slate-200' : 'text-slate-400') : 'text-slate-700'}`}>
                            {char}
                          </span>
                          {isCursor && (
                            <span className="inline-block w-0.5 h-[1em] bg-brand-cyan align-middle mx-px animate-pulse" />
                          )}
                        </span>
                      )
                    })}
                  </p>
                )
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline text-base px-7 py-3.5 group"
              >
                <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center group-hover:border-brand-cyan/50 transition-colors">
                  <Play size={10} className="ml-0.5 fill-current" />
                </span>
                Explore Services
              </button>
            </motion.div>

            {/* Partner ecosystem */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="pt-2"
            >
              <p className="text-xs text-slate-600 uppercase tracking-widest font-semibold mb-4">
                Powered by leading ecosystems
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'AWS', bg: 'from-orange-500/20 to-yellow-500/10', border: 'border-orange-500/20', text: 'text-orange-300' },
                  { name: 'Azure', bg: 'from-blue-500/20 to-cyan-500/10', border: 'border-blue-500/20', text: 'text-blue-300' },
                  { name: 'Google Cloud', bg: 'from-sky-500/20 to-blue-500/10', border: 'border-sky-500/20', text: 'text-sky-300' },
                  { name: 'Kubernetes', bg: 'from-brand-cyan/15 to-blue-500/10', border: 'border-brand-cyan/20', text: 'text-cyan-300' },
                  { name: 'GitHub', bg: 'from-white/5 to-white/5', border: 'border-white/10', text: 'text-slate-300' },
                  { name: 'Docker', bg: 'from-blue-400/15 to-cyan-400/10', border: 'border-blue-400/20', text: 'text-blue-300' },
                ].map((p, i) => (
                  <motion.span
                    key={p.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.85 + i * 0.07 }}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r ${p.bg} border ${p.border} ${p.text} backdrop-blur-sm`}
                  >
                    {p.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* How it works — 3 steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
              className="flex items-center gap-0 pt-1"
            >
              {[
                { step: '01', label: 'Consult & Plan' },
                { step: '02', label: 'Build & Test' },
                { step: '03', label: 'Deploy & Scale' },
              ].map((item, i) => (
                <div key={item.step} className="flex items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.05 + i * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/8 backdrop-blur-sm"
                  >
                    <span className="text-xs font-black gradient-text">{item.step}</span>
                    <span className="text-xs font-medium text-slate-300 whitespace-nowrap">{item.label}</span>
                  </motion.div>
                  {i < 2 && (
                    <div className="w-6 h-px bg-gradient-to-r from-brand-cyan/40 to-brand-purple/40 flex-shrink-0" />
                  )}
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </div>

      {/* Scroll indicator – pinned to bottom of section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-500 font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1 rounded-full bg-brand-cyan"
          />
        </div>
      </motion.div>
    </section>
  )
}
