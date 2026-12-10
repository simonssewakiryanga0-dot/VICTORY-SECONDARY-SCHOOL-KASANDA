import { useState, type ElementType } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown, FlaskConical, Globe2, GraduationCap, Laptop, LifeBuoy, Target, Users } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import { aLevelCombinations, aLevelCombinationsNote, programmes, subjectGroups, supportPillars } from '../data/academics'

const icons: Record<string, ElementType> = { book: BookOpen, graduation: GraduationCap, flask: FlaskConical, globe: Globe2, laptop: Laptop }

export default function Academics() {
  const [open, setOpen] = useState('olevel')
  return (
    <>
      <PageHero eyebrow="Academics" title="Learning that builds confidence and capability." text="A structured academic programme with strong teaching, practical work and support for every stage of secondary school." image="/images/students-exam-prep.jpg" crumb="Academics" />

      <section className="section-space bg-white">
        <div className="container-page">
          <SectionTitle eyebrow="Programmes" title="Choose a pathway. Build a future." text="Select a programme to explore subjects and the learning approach." centre />
          <div className="mx-auto mt-10 grid max-w-4xl gap-4">
            {programmes.map(p => {
              const Icon = icons[p.icon] || BookOpen
              const active = open === p.id
              return (
                <div key={p.id} className={`overflow-hidden rounded-3xl border transition ${active ? 'border-royal/20 bg-white shadow-premium' : 'border-slate-100 bg-white shadow-sm'}`}>
                  <button onClick={() => setOpen(active ? '' : p.id)} className="flex w-full items-center gap-4 p-5 text-left sm:p-7" aria-expanded={active}>
                    <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${active ? 'bg-royal text-white' : 'bg-royal/10 text-royal'}`}><Icon className="h-7 w-7" /></div>
                    <div className="flex-1"><p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">{p.code}</p><h3 className="text-xl font-bold">{p.level}</h3><p className="mt-1 hidden text-sm text-slate-500 sm:block">{p.summary}</p></div>
                    <ChevronDown className={`h-5 w-5 text-slate-400 transition ${active ? 'rotate-180' : ''}`} />
                  </button>
                  {active && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="border-t border-slate-100 px-5 pb-7 sm:px-7">
                      <p className="mt-5 text-sm leading-7 text-slate-600 sm:hidden">{p.summary}</p>
                      <div className="mt-5 grid gap-7 md:grid-cols-2">
                        <div><h4 className="text-xs font-bold uppercase tracking-widest text-royal">Subjects offered</h4><div className="mt-3 flex flex-wrap gap-2">{p.subjects.map(s => <span key={s} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">{s}</span>)}</div></div>
                        <div><h4 className="text-xs font-bold uppercase tracking-widest text-royal">How we teach</h4><ul className="mt-3 grid gap-2.5">{p.approach.map(a => <li key={a} className="flex gap-2 text-sm text-slate-600"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-growth" />{a}</li>)}</ul></div>
                      </div>
                      {p.id === 'alevel' && (
                        <div className="mt-6 border-t border-slate-100 pt-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-royal">S.5 Admissions — 2027 Combinations</h4>
                            <span className="text-xs font-semibold text-gold-dark">{aLevelCombinationsNote}</span>
                          </div>
                          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                            {aLevelCombinations.map(c => (
                              <div key={c.code} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3.5">
                                <span className="rounded-xl bg-navy px-2.5 py-1 font-display text-xs font-extrabold text-gold">{c.code}</span>
                                <div>
                                  <p className="text-xs font-bold text-navy">{c.subjects}</p>
                                  <p className="mt-0.5 text-[11px] text-slate-500">{c.pathways}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page">
          <SectionTitle eyebrow="Subject areas" title="A broad and balanced curriculum." text="Subject offerings should be confirmed against the school's current UNEB registration and timetable." centre />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {subjectGroups.map(g => {
              const Icon = icons[g.icon] || BookOpen
              return <div key={g.title} className="card"><div className={`grid h-12 w-12 place-items-center rounded-2xl ${g.colour}`}><Icon className="h-6 w-6" /></div><h3 className="mt-4 text-xl font-bold">{g.title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{g.description}</p></div>
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Academic support" title="No learner should have to struggle alone." text="Support is built into the school week through feedback, revision, mentoring and clear communication with families." />
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {supportPillars.map((p, i) => (
                <div key={p.title} className="rounded-2xl bg-slate-50 p-5">
                  {i === 0 ? <Target className="h-5 w-5 text-royal" /> : i === 1 ? <BookOpen className="h-5 w-5 text-royal" /> : i === 2 ? <Users className="h-5 w-5 text-royal" /> : <LifeBuoy className="h-5 w-5 text-royal" />}
                  <h3 className="mt-3 text-sm font-bold">{p.title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-navy p-8 text-white sm:p-10">
            <GraduationCap className="h-9 w-9 text-gold" />
            <h2 className="mt-5 text-2xl font-extrabold text-white">Career guidance that looks ahead.</h2>
            <p className="mt-3 text-sm leading-7 text-white/60">Subject choices shape opportunity. Learners receive guidance on combinations, higher education pathways and the habits employers value.</p>
            <ul className="mt-6 grid gap-3 text-sm text-white/75">
              {aLevelCombinations.map(c => <li key={c.code} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span><strong className="text-white">{c.code}</strong> — {c.subjects} <span className="text-white/55">({c.pathways})</span></span></li>)}
            </ul>
            <p className="mt-4 text-xs font-semibold text-gold">{aLevelCombinationsNote}</p>
            <Link to="/admissions" className="btn-gold mt-7">Apply for admission <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
