import { Check, Info, ShieldCheck } from 'lucide-react'
import type { FeeCategory } from '../types'
import { formatUGX } from '../data/fees'

export default function FeeCard({ fee, term, onDetails }: { fee: FeeCategory; term: string; onDetails: () => void }) {
  const boarding = fee.pathway === 'Boarding'
  return (
    <div className={`relative overflow-hidden rounded-3xl border p-6 shadow-card transition hover:-translate-y-1 hover:shadow-premium sm:p-8 ${boarding ? 'border-royal/20 bg-white' : 'border-slate-100 bg-white'}`}>
      {boarding && <div className="absolute right-0 top-0 rounded-bl-2xl bg-gold px-4 py-2 text-[10px] font-extrabold uppercase tracking-widest text-navy">{fee.level === 'A-Level' ? 'Hostel / Boarding' : 'Boarding'}</div>}
      <div className={`mb-5 inline-flex rounded-2xl bg-gradient-to-br ${fee.accent} p-3 text-white shadow-md`}><ShieldCheck className="h-6 w-6" /></div>
      <h3 className="text-2xl font-extrabold">{fee.name}</h3>
      <p className="mt-2 text-sm text-slate-500">{fee.tagline}</p>
      <div className="mt-6 flex items-end gap-2">
        <span className="text-4xl font-extrabold tracking-tight text-navy">{formatUGX(fee.amount)}</span>
      </div>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">per term · {term}</p>
      <ul className="mt-6 grid gap-3">
        {fee.includes.map(item => <li key={item} className="flex gap-2.5 text-sm text-slate-600"><Check className="mt-0.5 h-4 w-4 shrink-0 text-growth" />{item}</li>)}
      </ul>
      <button onClick={onDetails} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-royal"><Info className="h-4 w-4" /> View fee details</button>
    </div>
  )
}
