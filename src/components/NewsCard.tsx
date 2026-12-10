import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays } from 'lucide-react'
import type { NewsArticle } from '../types'

export default function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-premium">
      <div className="relative h-48 overflow-hidden">
        <img src={article.image} alt={article.title} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-royal backdrop-blur">{article.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-slate-400"><CalendarDays className="h-3.5 w-3.5" />{new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
        <h3 className="mt-3 text-lg font-bold leading-snug transition group-hover:text-royal">{article.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{article.excerpt}</p>
        <Link to={`/news/${article.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-royal">Read story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
      </div>
    </article>
  )
}
