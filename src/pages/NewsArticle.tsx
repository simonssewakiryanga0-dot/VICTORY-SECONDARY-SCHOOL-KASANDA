import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Share2 } from 'lucide-react'
import { news } from '../data/news'

export default function NewsArticle() {
  const { slug } = useParams()
  const article = news.find(a => a.slug === slug)
  if (!article) return <div className="container-page py-24 text-center"><h1 className="text-3xl font-bold">Story not found</h1><Link to="/news" className="btn-primary mt-6">Back to news</Link></div>
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy py-20">
        <img src={article.image} alt="" className="absolute inset-0 h-full w-full object-cover object-center brightness-110" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 from-10% via-navy/65 via-45% to-navy/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-navy/10" />
        <div className="hero-grid absolute inset-0 opacity-35" />
        <div className="container-page relative max-w-4xl">
          <Link to="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-gold"><ArrowLeft className="h-4 w-4" /> All news</Link>
          <span className="mt-6 inline-block rounded-full bg-gold px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-navy">{article.category}</span>
          <h1 className="mt-4 text-balance text-3xl font-extrabold text-white sm:text-5xl">{article.title}</h1>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/50"><CalendarDays className="h-4 w-4" />{new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · Demonstration article</p>
        </div>
      </section>
      <article className="section-space bg-white">
        <div className="container-page max-w-3xl">
          <img src={article.image} alt={article.title} className="aspect-[16/9] w-full rounded-3xl object-cover object-top shadow-card" />
          <p className="mt-7 text-lg font-semibold leading-8 text-navy">{article.excerpt}</p>
          <div className="prose-school mt-5">{article.body.map((p, i) => <p key={i}>{p}</p>)}</div>
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-800">This is demonstration content created to show the news layout. It is not an official announcement from Victory Secondary School Kassanda.</div>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <Link to="/news" className="inline-flex items-center gap-2 text-sm font-bold text-royal"><ArrowLeft className="h-4 w-4" /> Back to news</Link>
            <button onClick={() => navigator.clipboard?.writeText(window.location.href)} className="btn-ghost !py-2.5"><Share2 className="h-4 w-4" /> Copy link</button>
          </div>
        </div>
      </article>
    </>
  )
}
