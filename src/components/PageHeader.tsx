import { motion } from 'framer-motion'

interface Props {
  label: string
  title: string
  subtitle?: string
}

export default function PageHeader({ label, title, subtitle }: Props) {
  return (
    <div className="relative bg-black overflow-hidden border-b border-white/[0.06] px-6 lg:px-12 xl:px-20 pt-36 pb-20">
      {/* Glow orbs */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-brand-cyan/8 blur-3xl -top-32 -left-24 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-brand-purple/8 blur-3xl -top-10 right-0 pointer-events-none" />
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <span className="section-tag mb-6 inline-flex">{label}</span>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black gradient-text leading-[1.06] tracking-tight max-w-4xl mt-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-slate-400 text-lg mt-6 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  )
}
