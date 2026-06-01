import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

const LINES = [
  'AI-native engineering. Shipped faster, tested harder, scaled without limits.',
  'Every solution compounds your advantage — built for the age of AI.',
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
  const typedCount = useTypewriter(FULL_TEXT, 30, 2200)

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">

      {/* Background image */}
      <img
        src="/hero-banner.png"
        alt=""
        className="absolute inset-0 w-full h-full object-contain object-center"
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />
      {/* Dark overlay so text stays readable */}
      <div className="absolute inset-0 bg-black/40" />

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
                AI-NATIVE · ENGINEERING-LED · IMPACT-DRIVEN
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
                <span className="gradient-text-hero">Scale Globally.</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-xl sm:text-2xl leading-relaxed max-w-xl space-y-3 font-medium"
            >
              {LINES.map((line, li) => {
                const lineStart = LINES.slice(0, li).join(' ').length + (li > 0 ? 1 : 0)
                // Build a set of char indices that are part of "AI" in this line
                const aiIndices = new Set<number>()
                let searchFrom = 0
                while (true) {
                  const pos = line.indexOf('AI', searchFrom)
                  if (pos === -1) break
                  aiIndices.add(pos)
                  aiIndices.add(pos + 1)
                  searchFrom = pos + 2
                }
                return (
                  <p key={li}>
                    {line.split('').map((char, ci) => {
                      const globalIndex = lineStart + ci
                      const isTyped = globalIndex < typedCount
                      const isCursor = globalIndex === typedCount
                      const isAI = aiIndices.has(ci)
                      return (
                        <span key={ci}>
                          <span className={`transition-colors duration-100 font-black ${
                            isTyped
                              ? isAI ? 'text-brand-cyan' : (li === 0 ? 'text-white' : 'text-slate-200')
                              : 'text-slate-600'
                          }`}>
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
