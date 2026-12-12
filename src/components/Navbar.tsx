import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone, Facebook, Youtube } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'
import TikTokIcon from './TikTokIcon'
import { schoolInfo } from '../data/schoolInfo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/fees', label: 'Fees' },
  { to: '/school-life', label: 'School Life' },
  { to: '/news', label: 'News' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setMoreOpen(false) }, [location.pathname])

  const primary = links.slice(0, 6)
  const more = links.slice(6)

  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? 'bg-white/90 shadow-sm backdrop-blur-xl' : 'bg-white/70 backdrop-blur-md'}`}>
      <div className="container-page flex h-[76px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {primary.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold transition xl:px-3.5 ${isActive ? 'bg-royal/10 text-royal' : 'text-slate-600 hover:text-royal'}`}>
              {l.label}
            </NavLink>
          ))}
          <div className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button className="flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold text-slate-600 transition hover:text-royal xl:px-3.5" aria-expanded={moreOpen} aria-haspopup="true">
              More <ChevronDown className={`h-4 w-4 transition ${moreOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.16 }} className="absolute right-0 top-full w-52 pt-2">
                  <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-premium">
                    {more.map(l => (
                      <NavLink key={l.to} to={l.to} className={({ isActive }) => `block rounded-xl px-4 py-2.5 text-sm font-semibold ${isActive ? 'bg-royal/10 text-royal' : 'text-slate-600 hover:bg-slate-50'}`}>{l.label}</NavLink>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
        <div className="hidden items-center gap-1.5 lg:flex xl:gap-2">
          <a
            href={schoolInfo.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Victory Secondary School Kassanda on Facebook"
            title="Facebook"
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-royal transition hover:border-royal hover:bg-royal hover:text-white xl:h-10 xl:w-10"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href={schoolInfo.youtube}
            target="_blank"
            rel="noreferrer"
            aria-label="Victory Secondary School Kassanda on YouTube"
            title="YouTube"
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white xl:h-10 xl:w-10"
          >
            <Youtube className="h-4 w-4" />
          </a>
          <a
            href={schoolInfo.tiktok}
            target="_blank"
            rel="noreferrer"
            aria-label="Victory Secondary School Kassanda on TikTok"
            title="TikTok"
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-navy transition hover:border-navy hover:bg-navy hover:text-white xl:h-10 xl:w-10"
          >
            <TikTokIcon className="h-4 w-4" />
          </a>
          <Link to="/contact" className="hidden items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:text-royal 2xl:flex">
            <Phone className="h-4 w-4" /> Enquire
          </Link>
          <Link to="/admissions" className="btn-primary whitespace-nowrap !px-4 !py-2.5 xl:!px-5">Apply Now</Link>
        </div>
        <button onClick={() => setOpen(v => !v)} className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-navy lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
            <nav className="container-page grid gap-1 py-4" aria-label="Mobile navigation">
              {links.map(l => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'bg-royal/10 text-royal' : 'text-slate-600 hover:bg-slate-50'}`}>{l.label}</NavLink>
              ))}
              <div className="mt-2 flex flex-wrap gap-2">
                <a href={schoolInfo.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-royal hover:bg-slate-50">
                  <Facebook className="h-4 w-4" /> Facebook
                </a>
                <a href={schoolInfo.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-slate-50">
                  <Youtube className="h-4 w-4" /> YouTube
                </a>
                <a href={schoolInfo.tiktok} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-navy hover:bg-slate-50">
                  <TikTokIcon className="h-4 w-4" /> TikTok
                </a>
              </div>
              <Link to="/admissions" className="btn-gold mt-3 w-full">Apply Now</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
