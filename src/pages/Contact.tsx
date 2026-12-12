import { Link } from 'react-router-dom'
import { Clock, Facebook, Mail, MapPin, MessageCircle, Navigation, Phone, Youtube } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import ContactForm from '../components/ContactForm'
import TikTokIcon from '../components/TikTokIcon'
import { getWhatsAppHref, schoolInfo } from '../data/schoolInfo'

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(schoolInfo.mapQuery)}&output=embed`
  const whatsapp = getWhatsAppHref('Hello Victory Secondary School, I would like to inquire about admissions.')
  return (
    <>
      <PageHero eyebrow="Contact us" title="Let's talk about your child's future." text="Find the school, record an enquiry and get directions to Kassanda District town." image="/images/compound-decorated.jpg" crumb="Contact" />

      <section className="section-space bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle eyebrow="Reach us" title="School contact details." text="Contact Victory Secondary School directly by telephone, email, WhatsApp or visit our campus in Kassanda." />
            <div className="mt-7 grid gap-4">
              <div className="flex gap-4 rounded-2xl bg-slate-50 p-5"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal"><MapPin className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Address</p><p className="mt-1 text-sm leading-6 text-slate-600">{schoolInfo.address}</p></div></div>
              <div className="flex gap-4 rounded-2xl bg-slate-50 p-5"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal"><Phone className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Telephone & WhatsApp</p><p className="mt-1 text-sm leading-6 text-slate-600"><a href={schoolInfo.phoneHref} className="font-semibold text-navy hover:text-royal">{schoolInfo.phonePrimary}</a> / <a href={schoolInfo.secondaryPhoneHref} className="font-semibold text-navy hover:text-royal">{schoolInfo.phoneSecondary}</a><span className="block text-xs text-slate-500">WhatsApp: {schoolInfo.whatsappDisplay}</span></p></div></div>
              <div className="flex gap-4 rounded-2xl bg-slate-50 p-5"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal"><Mail className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</p><p className="mt-1 text-sm leading-6 text-slate-600"><a href={schoolInfo.emailHref} className="font-semibold text-navy hover:text-royal">{schoolInfo.email}</a></p></div></div>
              <div className="flex gap-4 rounded-2xl bg-slate-50 p-5"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal"><Clock className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Office hours</p><p className="mt-1 text-sm leading-6 text-slate-600">{schoolInfo.officeHours}</p></div></div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-growth px-5 py-3 text-sm font-bold text-white transition hover:bg-green-800"><MessageCircle className="h-4 w-4" /> WhatsApp enquiry</a>
              <a href={schoolInfo.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-royal px-5 py-3 text-sm font-bold text-white transition hover:bg-royal-dark" aria-label="Visit Victory Secondary School Kassanda Facebook page"><Facebook className="h-4 w-4" /> Facebook page</a>
              <a href={schoolInfo.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700" aria-label="Visit Victory Secondary School Kassanda on YouTube"><Youtube className="h-4 w-4" /> YouTube</a>
              <a href={schoolInfo.tiktok} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-light" aria-label="Visit Victory Secondary School Kassanda on TikTok"><TikTokIcon className="h-4 w-4" /> TikTok</a>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-bold">Send an enquiry</h2>
            <p className="mt-2 text-sm text-slate-500">Send your enquiry directly to Victory Secondary School Kassanda administration.</p>
            <div className="mt-5"><ContactForm /></div>
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-card">
            <iframe title="Map showing Kassanda District town" src={mapSrc} className="h-[360px] w-full sm:h-[440px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="rounded-[2rem] bg-navy p-7 text-white sm:p-9">
            <Navigation className="h-8 w-8 text-gold" />
            <h2 className="mt-4 text-2xl font-extrabold text-white">Directions</h2>
            <div className="mt-4 grid gap-4 text-sm leading-7 text-white/60">
              <p>The school is located in Kassanda District town, near Kyato Hotel, approximately 20 km from Myanzi.</p>
              <p>Use the map as a general guide. Exact coordinates and a pinned school location should be added once confirmed by administration.</p>
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(schoolInfo.mapQuery)}`} target="_blank" rel="noreferrer" className="btn-gold mt-6">Open in Google Maps</a>
            <p className="mt-4 text-xs text-white/35">Map search uses a location description, not invented coordinates.</p>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page text-center">
          <SectionTitle eyebrow="Ready to apply?" title="Take the next step." text="Review the admissions requirements or start a demonstration application." centre />
          <div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/admissions" className="btn-primary">Apply Now</Link><Link to="/fees" className="btn-ghost">View fees</Link></div>
        </div>
      </section>
    </>
  )
}
