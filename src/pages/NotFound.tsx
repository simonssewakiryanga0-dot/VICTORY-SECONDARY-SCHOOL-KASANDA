import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center bg-slate-50 px-4 py-20 text-center">
      <div>
        <p className="font-display text-7xl font-extrabold text-royal/20">404</p>
        <h1 className="mt-2 text-3xl font-extrabold">This page could not be found.</h1>
        <p className="mt-3 text-slate-500">The link may be outdated, or the page may have moved.</p>
        <Link to="/" className="btn-primary mt-6"><ArrowLeft className="h-4 w-4" /> Return home</Link>
      </div>
    </section>
  )
}
