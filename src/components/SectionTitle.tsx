import { motion } from 'framer-motion'

export default function SectionTitle({ eyebrow, title, text, centre = false, light = false }: { eyebrow: string; title: string; text?: string; centre?: boolean; light?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className={centre ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className={`eyebrow ${light ? '!bg-white/10 !text-gold' : ''}`}>{eyebrow}</span>
      <h2 className={`mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? 'text-white' : ''}`}>{title}</h2>
      {text && <p className={`mt-4 leading-7 ${light ? 'text-white/65' : 'text-slate-600'}`}>{text}</p>}
    </motion.div>
  )
}
