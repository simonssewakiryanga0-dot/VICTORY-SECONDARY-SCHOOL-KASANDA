import { Link } from 'react-router-dom'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Victory Secondary School home">
      <div className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-0.5 shadow-md ring-1 ring-slate-200/70">
        <img src="/images/logo.jpg" alt="Victory Secondary School Kassanda logo" className="h-full w-full object-contain" />
      </div>
      <div className="leading-tight">
        <span className={`block font-display text-[15px] font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>Victory Secondary School</span>
        <span className={`block text-[10px] font-bold uppercase tracking-[0.22em] ${light ? 'text-white/60' : 'text-royal'}`}>Kassanda · Uganda</span>
      </div>
    </Link>
  )
}
