import type { ElementType } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Award, Compass, Eye, Heart, Scale, ShieldCheck, Sprout, Target, Users } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import { schoolInfo } from '../data/schoolInfo'

const icons: Record<string, ElementType> = { shield: ShieldCheck, award: Award, scale: Scale, sprout: Sprout, users: Users, heart: Heart }

export default function About() {
  return (
    <>
      <PageHero eyebrow="About our school" title="A community rooted in purpose." text="Victory Secondary School Kassanda exists to combine academic excellence with strong character formation." image="/images/compound-decorated.jpg" crumb="About" />

      <section className="section-space bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionTitle eyebrow="Our story" title="Built to serve learners and families in Kassanda." />
            <div className="prose-school mt-6">
              <p>Victory Secondary School (Victory S.S.) is a co-educational boarding and day school offering both O-Level and A-Level education in Kassanda District, Uganda ({schoolInfo.poBox}).</p>
              <p><strong className="text-navy">History placeholder:</strong> the school's founding date, founders and milestones have not yet been supplied. This section should be replaced with verified historical information from the school's records.</p>
              <p>What is clear is the school's direction: a disciplined learning culture, strong teaching, practical opportunity and a commitment to responsible citizenship.</p>
            </div>
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-800"><strong>Content notice:</strong> history, leadership names and achievements on this page are placeholders and must be verified before publishing.</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative">
            <img src="/images/students-campus.jpg" alt="Victory Secondary School Kassanda students outside classroom block" loading="lazy" className="h-full min-h-[360px] w-full rounded-[2rem] object-cover object-top shadow-premium" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-navy/90 p-5 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-widest text-gold">Our motto</p>
              <p className="mt-1 font-display text-lg font-bold text-white">{schoolInfo.motto}</p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-white/70">{schoolInfo.admissionsMotto}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            { title: 'Our vision', icon: Eye, text: schoolInfo.vision },
            { title: 'Our mission', icon: Target, text: 'To provide quality, learner-centred secondary education that develops knowledge, skills, discipline and service.' },
            { title: 'Our philosophy', icon: Compass, text: 'Every learner can grow when expectations are high, support is consistent and character is deliberately taught.' }
          ].map((c, i) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="card">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-royal/10 text-royal"><c.icon className="h-6 w-6" /></div>
              <h2 className="mt-5 text-xl font-bold">{c.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <SectionTitle eyebrow="Core values" title="The habits we want to see in every learner." text={schoolInfo.coreValuesSummary} centre />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {schoolInfo.values.map((v, i) => {
              const Icon = icons[v.icon] || ShieldCheck
              return (
                <motion.div key={v.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-3xl border border-slate-100 p-6 transition hover:border-royal/20 hover:shadow-card">
                  <Icon className="h-7 w-7 text-royal" />
                  <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{v.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-navy">
        <div className="container-page">
          <SectionTitle eyebrow="School leadership" title="Guiding the school community." text="Leadership profiles are placeholders until official names and biographies are provided." centre light />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {schoolInfo.leadership.map((l, i) => (
              <motion.div key={l.role} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                {i === 0 ? (
                  <div className="mx-auto h-20 w-20 overflow-hidden rounded-full ring-2 ring-gold"><img src="/images/director-portrait.jpg" alt="School Director of Victory Secondary School Kassanda" loading="lazy" className="h-full w-full object-cover object-top" /></div>
                ) : (
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-gold to-gold-dark font-display text-2xl font-extrabold text-navy">{l.role.charAt(0)}</div>
                )}
                <h3 className="mt-4 text-base font-bold text-white">{l.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold">{l.role}</p>
                <p className="mt-3 text-xs text-white/40">{l.note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Why choose Victory SS" title="A serious school with a human heart." text="Parents want more than buildings. They want a place where their child is known, challenged and supported." />
            <div className="mt-7 grid gap-4">
              {['Clear academic expectations and regular feedback', 'Day and boarding options for different family needs', 'A disciplined environment with pastoral support', 'Opportunities in sport, science, leadership and service', 'A location that serves the Kassanda community'].map(item => (
                <div key={item} className="flex gap-3 text-sm font-semibold text-navy"><ShieldCheck className="h-5 w-5 shrink-0 text-growth" />{item}</div>
              ))}
            </div>
            <Link to="/admissions" className="btn-primary mt-8">Explore admissions <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <img src="/images/alevel-friends-smiling.jpg" alt="Victory Secondary School Kassanda A-Level students on campus" loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover object-top shadow-premium" />
        </div>
      </section>
    </>
  )
}
