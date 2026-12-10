import { useMemo, useState } from 'react'
import { CalendarDays, Clock, MapPin, Search } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import NewsCard from '../components/NewsCard'
import { news } from '../data/news'
import { events } from '../data/events'

const categories = ['All', 'Announcement', 'Academics', 'Sports', 'Achievement', 'School Life'] as const

export default function News() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const filtered = useMemo(() => news.filter(a => {
    const matchQ = `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(query.toLowerCase())
    return matchQ && (category === 'All' || a.category === category)
  }), [query, category])

  return (
    <>
      <PageHero eyebrow="News & events" title="Stories, announcements and dates." text="Follow school updates, academic news, sport and the events that bring the community together." image="/images/field-trip-safari.jpg" crumb="News & Events" />

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <SectionTitle eyebrow="Newsroom" title="Latest from Victory SS." text="All stories on this page are demonstration content and should be replaced with verified school updates." />
            <label className="relative block w-full lg:max-w-sm">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search news and announcements..." className="input !pl-11" aria-label="Search news" />
            </label>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {categories.map(c => <button key={c} onClick={() => setCategory(c)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${category === c ? 'bg-royal text-white' : 'bg-slate-100 text-slate-500 hover:text-navy'}`}>{c}</button>)}
          </div>
          {filtered.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map(a => <NewsCard key={a.id} article={a} />)}</div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-200 p-12 text-center"><p className="font-bold text-navy">No stories match your search.</p><button onClick={() => { setQuery(''); setCategory('All') }} className="mt-3 text-sm font-bold text-royal">Clear filters</button></div>
          )}
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page">
          <SectionTitle eyebrow="Events calendar" title="Upcoming dates." text="Demonstration calendar — confirm every date with school administration." centre />
          <div className="mx-auto mt-9 max-w-4xl">
            {events.map(e => (
              <div key={e.id} className="mb-3 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-royal/10 text-royal"><span className="text-center leading-none"><span className="block text-2xl font-extrabold">{new Date(e.date).getDate()}</span><span className="mt-1 block text-[10px] font-bold uppercase">{new Date(e.date).toLocaleString('en', { month: 'short' })}</span></span></div>
                <div className="flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-navy">{e.title}</h3><span className="rounded-full bg-gold/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-dark">{e.category}</span></div><p className="mt-1 text-sm text-slate-500">{e.description}</p><div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-400"><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{e.time}</span><span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{e.venue}</span></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
