import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Rocket, Phone } from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="relative py-28 overflow-hidden bg-white border-t border-black/[0.06]">
      <div className="relative w-full px-6 lg:px-12 xl:px-20 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag mb-4 inline-block">Ready to Start?</span>

          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black text-gray-900 mt-6 mb-6 leading-tight">
            Let's Build
            <br />
            <span className="gradient-text">Something Amazing</span>
          </h2>

          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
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
