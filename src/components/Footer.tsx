import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone, Clock, ArrowUpRight, MessageCircle, Facebook, Youtube } from 'lucide-react'
import Logo from './Logo'
import TikTokIcon from './TikTokIcon'
import { getWhatsAppHref, schoolInfo } from '../data/schoolInfo'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">{schoolInfo.tagline}</p>
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Our motto</p>
            <p className="mt-2 text-sm text-white/70">{schoolInfo.motto} · {schoolInfo.admissionsMotto}</p>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Explore</h3>
          <ul className="mt-5 grid gap-3 text-sm text-white/65">
            {[['About our school','/about'],['Academics','/academics'],['Admissions','/admissions'],['Fees & accommodation','/fees'],['School life','/school-life']].map(([label,to]) => (
              <li key={to}><Link to={to} className="inline-flex items-center gap-1 transition hover:text-gold">{label} <ArrowUpRight className="h-3.5 w-3.5" /></Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Information</h3>
          <ul className="mt-5 grid gap-3 text-sm text-white/65">
            {[['News & events','/news'],['Photo gallery','/gallery'],['Contact us','/contact'],['Apply now','/admissions']].map(([label,to]) => (
              <li key={to}><Link to={to} className="inline-flex items-center gap-1 transition hover:text-gold">{label} <ArrowUpRight className="h-3.5 w-3.5" /></Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Visit or contact</h3>
          <ul className="mt-5 grid gap-4 text-sm text-white/65">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span>{schoolInfo.poBox}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span><a href={schoolInfo.phoneHref} className="transition hover:text-gold">{schoolInfo.phonePrimary}</a> / <a href={schoolInfo.secondaryPhoneHref} className="transition hover:text-gold">{schoolInfo.phoneSecondary}</a></span></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><a href={schoolInfo.emailHref} className="transition hover:text-gold">{schoolInfo.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span>{schoolInfo.officeHours}</span></li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={getWhatsAppHref('Hello Victory Secondary School, I would like to inquire about admissions.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-growth px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a href={schoolInfo.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-royal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-royal-dark" aria-label="Victory Secondary School Kassanda on Facebook">
              <Facebook className="h-4 w-4" /> Facebook
            </a>
            <a href={schoolInfo.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700" aria-label="Victory Secondary School Kassanda on YouTube">
              <Youtube className="h-4 w-4" /> YouTube
            </a>
            <a href={schoolInfo.tiktok} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20" aria-label="Victory Secondary School Kassanda on TikTok">
              <TikTokIcon className="h-4 w-4" /> TikTok
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Victory Secondary School Kassanda. All rights reserved.</p>
          <p>Demonstration website · Content requires verification by school administration.</p>
        </div>
      </div>
    </footer>
  )
}
