import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-navy-800 overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent" />

      <div className="w-full px-6 lg:px-12 xl:px-20">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4 inline-block">What We Do</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-4 mb-4">
            Our <span className="gradient-text">Core Services</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base">
            Every layer of the software lifecycle — engineered with precision and delivered with excellence.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className={`group relative bg-navy-900 border border-white/[0.07] ${service.borderHover} rounded-2xl overflow-hidden cursor-pointer transition-all duration-300`}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 50% -10%, ${service.glow}, transparent 60%)` }}
              />

              {/* Service image */}
              <div className="relative w-full h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
                {/* Bottom fade into card body */}
                <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-navy-900 to-transparent" />
              </div>

              {/* Card body */}
              <div className="relative z-10 px-5 pb-5 pt-4">
                <h3 className="text-base font-bold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{service.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono text-slate-400 bg-white/5 border border-white/8 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  to={`/services/${service.slug}`}
                  className={`flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:${service.iconColor} transition-colors duration-300`}
                >
                  Learn more <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${service.accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
