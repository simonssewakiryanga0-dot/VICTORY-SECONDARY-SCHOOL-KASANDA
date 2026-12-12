import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, FlaskConical, Globe2, GraduationCap, HeartHandshake, Home as HomeIcon, MapPin, Music2, Play, Quote, ShieldCheck, Sparkles, Users } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import NewsCard from '../components/NewsCard'
import HeroVideoButton, { NativeVideoModal } from '../components/HeroVideoButton'
import { news } from '../data/news'
import { events } from '../data/events'
import { schoolInfo } from '../data/schoolInfo'

const fadeUp = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.55 } }

const programmes = [
  { title: 'Ordinary Level', subtitle: 'O-Level', text: 'A strong academic foundation with sciences, humanities, languages and practical subjects.', icon: BookOpen, colour: 'bg-royal/10 text-royal' },
  { title: 'Advanced Level', subtitle: 'A-Level', text: 'Focused combinations that prepare learners for university and professional pathways.', icon: GraduationCap, colour: 'bg-amber-50 text-gold-dark' },
  { title: 'Sciences & ICT', subtitle: 'Practical learning', text: 'Laboratory work, digital confidence and problem-solving for a changing world.', icon: FlaskConical, colour: 'bg-emerald-50 text-growth' }
]

const facilities = [
  { title: 'Science laboratories', text: 'Spaces for guided experiments and practical discovery.', icon: FlaskConical },
  { title: 'Library & reading', text: 'A quiet environment for research, revision and wider reading.', icon: BookOpen },
  { title: 'Boarding facilities', text: 'Structured residential life with supervision and study time.', icon: HomeIcon },
  { title: 'Sports grounds', text: 'Room for fitness, teamwork and healthy competition.', icon: HeartHandshake },
  { title: 'Dining & welfare', text: 'Meals and pastoral support that keep learners ready to learn.', icon: Users },
  { title: 'ICT & digital skills', text: 'Foundational technology skills for academic and future success.', icon: Globe2 }
]

const life = [
  { title: 'Sports & athletics', text: 'Football, netball, volleyball, athletics and house competition.', icon: HeartHandshake },
  { title: 'Music, dance & drama', text: 'Performance, creativity and confident self-expression.', icon: Music2 },
  { title: 'Clubs & leadership', text: 'Debate, science, environment, service and student leadership.', icon: ShieldCheck },
  { title: 'Fieldwork & trips', text: 'Geography and science learning beyond the classroom.', icon: MapPin }
]

const testimonials = [
  { quote: "The school's emphasis on discipline and consistent study has helped our daughter become more confident and focused.", name: 'Parent testimonial', detail: 'Demonstration quote · name withheld' },
  { quote: 'Teachers communicate clearly and the boarding routine gives learners a stable environment to concentrate on their goals.', name: 'Parent testimonial', detail: 'Demonstration quote · name withheld' },
  { quote: 'There is a real sense of community here. Learners are encouraged to participate, lead and support one another.', name: 'Parent testimonial', detail: 'Demonstration quote · name withheld' }
]

export default function Home() {
  const [videoOpen, setVideoOpen] = useState(false)
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100vh-76px)] flex-col justify-between overflow-hidden bg-navy">
        <img src="/images/assembly-lineup.jpg" alt="Victory Secondary School Kassanda students on campus" className="absolute inset-0 h-full w-full object-cover object-center brightness-110" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 from-10% via-navy/65 via-45% to-navy/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-navy/10" />
        <div className="hero-grid absolute inset-0 opacity-35" />
        <div className="container-page relative flex flex-1 flex-col items-center justify-center gap-10 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="w-full max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold backdrop-blur">Kassanda · Uganda <Sparkles className="h-3.5 w-3.5" /></span>
            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[64px]">Building Responsible Citizens Through <span className="text-gold">Quality Education.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">Victory Secondary School Kassanda is a community where discipline, curiosity and achievement grow together — preparing learners for examinations, higher education and responsible adulthood.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/admissions" className="btn-gold">Apply Now <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/about" className="btn-outline">Discover Our School</Link>
              <button type="button" onClick={() => setVideoOpen(true)} className="btn-outline">
                <Play className="h-4 w-4 fill-current text-gold" /> Watch School Video
              </button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/60">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> O-Level & A-Level</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> Day & boarding</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> Character & excellence</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.15 }} className="flex items-center justify-center lg:flex-1">
            <HeroVideoButton onOpen={() => setVideoOpen(true)} />
          </motion.div>
        </div>
        <div className="relative z-10">
          <div className="container-page">
            <div className="grid grid-cols-2 overflow-hidden rounded-t-3xl border border-white/10 bg-white/10 backdrop-blur-xl lg:grid-cols-4">
              {schoolInfo.stats.map((s, i) => (
                <div key={s.label} className={`px-4 py-3.5 sm:px-5 sm:py-4 ${i < 3 ? 'border-white/10 lg:border-r' : ''} ${i % 2 === 0 ? 'border-r border-white/10 lg:border-r' : ''} ${i < 2 ? 'border-b border-white/10 lg:border-b-0' : ''}`}>
                  <p className="font-display text-base font-extrabold text-gold sm:text-lg">{s.value}</p>
                  <p className="mt-0.5 text-xs text-white/55">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <motion.div {...fadeUp} className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-premium">
              <img src="/images/olevel-classroom-study.jpg" alt="Victory Secondary School O-Level students studying together in class" loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
            </div>
            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-gold p-5 shadow-premium sm:-right-6">
              <p className="font-display text-3xl font-extrabold text-navy">O & A</p>
              <p className="text-xs font-bold uppercase tracking-wider text-navy/70">Level pathways</p>
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <SectionTitle eyebrow="Welcome to Victory SS" title="A school built around the whole learner." text="Academic success matters — and so does character. Our approach combines clear teaching, structured support and a community culture that helps young people grow in confidence and responsibility." />
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {['Disciplined learning culture', 'Supportive teachers and staff', 'Day and boarding pathways', 'Opportunities beyond the classroom'].map(item => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-growth" /><span className="text-sm font-semibold text-navy">{item}</span></div>
              ))}
            </div>
            <Link to="/about" className="btn-primary mt-7">Learn more about us <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page">
          <SectionTitle eyebrow="Principal's welcome" title="A message to parents and learners." centre />
          <motion.div {...fadeUp} className="mx-auto mt-10 max-w-4xl rounded-[2rem] border border-slate-100 bg-white p-7 shadow-card sm:p-10">
            <Quote className="h-10 w-10 text-gold" />
            <p className="mt-5 font-display text-lg leading-8 text-navy sm:text-xl">Welcome to Victory Secondary School Kassanda. Our purpose is simple: to help every learner grow academically, socially and morally. We believe that quality education is built on disciplined habits, caring relationships and high expectations.</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">Whether your child is joining us as a day scholar or a boarder, our community is committed to providing a safe, focused and encouraging environment. We invite you to explore our programmes, visit the school and speak with us about your child's future.</p>
            <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-6">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-royal/10"><img src="/images/director-portrait.jpg" alt="Director of Victory Secondary School Kassanda" loading="lazy" className="h-full w-full object-cover object-top" /></div>
              <div><p className="font-bold text-navy">Principal's name to be confirmed</p><p className="text-xs text-slate-500">Victory Secondary School Kassanda</p></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="Academic programmes" title="Pathways designed for progress." text="From a broad O-Level foundation to focused A-Level study, learners are guided by clear expectations and practical support." />
            <Link to="/academics" className="btn-ghost">Explore academics <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {programmes.map((p, i) => (
              <motion.div key={p.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }} className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-premium">
                <div className={`grid h-14 w-14 place-items-center rounded-2xl ${p.colour}`}><p.icon className="h-7 w-7" /></div>
                <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">{p.subtitle}</p>
                <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{p.text}</p>
                <Link to="/academics" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-royal">View programme <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-navy">
        <div className="container-page">
          <SectionTitle eyebrow="School facilities" title="Spaces that support serious learning." text="A good learning environment removes distractions and makes good habits easier." centre light />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f, i) => (
              <motion.div key={f.title} {...fadeUp} transition={{ duration: 0.45, delay: i * 0.05 }} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
                <f.icon className="h-7 w-7 text-gold" />
                <h3 className="mt-4 text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <SectionTitle eyebrow="Student life" title="Growth happens beyond the classroom." text="Sport, service, creativity and leadership help learners discover strengths and build confidence." centre />
          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {life.map((l, i) => (
              <motion.div key={l.title} {...fadeUp} transition={{ duration: 0.45, delay: i * 0.06 }} className="rounded-3xl bg-slate-50 p-6">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-royal shadow-sm"><l.icon className="h-6 w-6" /></div>
                <h3 className="mt-4 text-lg font-bold">{l.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{l.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/school-life" className="btn-primary">Explore school life <ArrowRight className="h-4 w-4" /></Link>
            <button type="button" onClick={() => setVideoOpen(true)} className="btn-ghost">
              <Play className="h-4 w-4 fill-current text-royal" /> Watch Victory Dance
            </button>
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="Latest news" title="What's happening at Victory SS." text="Demonstration stories showing the kind of updates the school can share." />
            <Link to="/news" className="btn-ghost">All news <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.slice(0, 3).map(a => <NewsCard key={a.id} article={a} />)}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <SectionTitle eyebrow="Upcoming events" title="Dates for your diary." text="A demonstration calendar. Confirm all dates with school administration before planning." />
          <div className="grid gap-3">
            {events.slice(0, 4).map(e => (
              <div key={e.id} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-royal/10 text-royal"><span className="text-center leading-none"><span className="block text-lg font-extrabold">{new Date(e.date).getDate()}</span><span className="mt-1 block text-[10px] font-bold uppercase">{new Date(e.date).toLocaleString('en', { month: 'short' })}</span></span></div>
                <div className="min-w-0"><h3 className="truncate font-bold text-navy">{e.title}</h3><p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500"><CalendarDays className="h-3.5 w-3.5" />{e.time} · {e.venue}</p></div>
              </div>
            ))}
            <Link to="/news" className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-royal">View events calendar <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="section-space bg-gradient-to-br from-royal to-navy">
        <div className="container-page">
          <SectionTitle eyebrow="Parent voices" title="Trusted by families who value the future." centre light />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.07 }} className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                <Quote className="h-7 w-7 text-gold" />
                <p className="mt-4 text-sm leading-7 text-white/75">“{t.quote}”</p>
                <div className="mt-5 border-t border-white/10 pt-4"><p className="text-sm font-bold text-white">{t.name}</p><p className="text-xs text-white/45">{t.detail}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-gold p-8 sm:p-12">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/30" />
            <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-navy/5" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-navy/60">Admissions are open</p>
                <h2 className="mt-3 text-balance text-3xl font-extrabold text-navy sm:text-4xl">Give your child a strong foundation for the future.</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-navy/70">Explore our admissions process, download the requirements and submit an enquiry. Our team will guide you through the next steps.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/admissions" className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-light">Start application</Link>
                <Link to="/contact" className="rounded-full border border-navy/20 bg-white/40 px-6 py-3 text-sm font-bold text-navy transition hover:bg-white/60">Book a visit</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NativeVideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  )
}
