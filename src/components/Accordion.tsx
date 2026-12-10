import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card">
      {items.map((item, i) => (
        <div key={item.q}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7" aria-expanded={open === i}>
            <span className="font-display text-sm font-bold text-navy sm:text-base">{item.q}</span>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${open === i ? 'bg-royal text-white' : 'bg-slate-100 text-slate-500'}`}><ChevronDown className={`h-4 w-4 transition ${open === i ? 'rotate-180' : ''}`} /></span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                <p className="px-5 pb-6 text-sm leading-7 text-slate-600 sm:px-7">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
