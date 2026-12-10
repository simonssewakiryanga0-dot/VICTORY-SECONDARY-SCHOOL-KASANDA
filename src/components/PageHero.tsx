import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PageHero({ eyebrow, title, text, image, crumb }: { eyebrow: string; title: string; text: string; image: string; crumb: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover object-center brightness-110" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 from-10% via-navy/65 via-45% to-navy/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-navy/10" />
      <div className="hero-grid absolute inset-0 opacity-35" />
      <div className="container-page relative py-20 sm:py-24 lg:py-28">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-2 text-xs font-semibold text-white/50">
            <Link to="/" className="hover:text-gold">Home</Link><ChevronRight className="h-3.5 w-3.5" /><span className="text-gold">{crumb}</span>
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-gold">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65">{text}</p>
        </motion.div>
      </div>
      <div className="relative h-1.5 w-full bg-gradient-to-r from-gold via-royal to-growth" />
    </section>
  )
}
