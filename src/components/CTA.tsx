import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Rocket, Phone } from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0D1123 0%, #0A0D1A 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />

      {/* Animated orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="orb w-[500px] h-[500px] bg-brand-purple/20 top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="orb w-[300px] h-[300px] bg-brand-cyan/15 top-0 right-1/4 pointer-events-none"
      />

      <div className="relative w-full px-6 lg:px-12 xl:px-20 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag mb-6">Ready to Start?</span>

          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black text-white mt-6 mb-6 leading-tight">
            Let's Build
            <br />
            <span className="gradient-text">Something Amazing</span>
          </h2>

          <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Whether you need a full-stack build, performance audit, security review, or cloud migration —
            ODSA Global has the expertise to make it happen. Faster.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/signup" className="btn-primary text-base px-8 py-4 group justify-center">
              <Rocket size={18} />
              Start Free Today
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="mailto:hello@odsaglobal.com"
              className="btn-outline text-base px-8 py-4 justify-center group"
            >
              <Phone size={16} />
              Talk to an Expert
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            {[
              '✓ No setup fees',
              '✓ Cancel anytime',
              '✓ 24/7 support',
              '✓ NDA available',
            ].map((item) => (
              <span key={item} className="flex items-center gap-1.5 text-slate-400">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
