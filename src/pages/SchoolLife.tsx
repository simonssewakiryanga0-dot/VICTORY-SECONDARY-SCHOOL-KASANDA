import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarDays, Camera, FlaskConical, HeartHandshake, MapPin, Music2, Play, ShieldCheck, Utensils, Users } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import Lightbox from '../components/Lightbox'
import { galleryImages } from '../data/gallery'

const features = [
  { title: 'Classroom life', text: 'Discussion, group work and clear instruction that keep learners actively involved.', icon: BookOpen },
  { title: 'Sports', text: 'Football, netball, volleyball, athletics and house competition build fitness and teamwork.', icon: HeartHandshake },
  { title: 'Science practicals', text: 'Laboratory sessions turn theory into observation, measurement and evidence.', icon: FlaskConical },
  { title: 'Geography fieldwork', text: 'Learning from the local environment through observation and field enquiry.', icon: MapPin },
  { title: 'Music, dance & drama', text: 'Performance and creative expression build confidence and community.', icon: Music2 },
  { title: 'Clubs & leadership', text: 'Debate, environment, service and student leadership develop responsible voices.', icon: ShieldCheck },
  { title: 'School meals', text: 'Regular meals support concentration, health and the rhythm of the school day.', icon: Utensils },
  { title: 'Boarding life', text: 'A structured routine with supervision, study time and pastoral care.', icon: Users }
]

const lifeImages = ['g12', 'g14', 'g17', 'g7', 'g8', 'g26', 'g1', 'g31'].map(id => galleryImages.find(g => g.id === id)!).filter(Boolean)

export default function SchoolLife() {
  const [index, setIndex] = useState<number | null>(null)
  const [playYt, setPlayYt] = useState(false)
  return (
    <>
      <PageHero eyebrow="School life" title="A full education, not just a timetable." text="Sport, science, service, creativity and leadership give learners room to discover what they can become." image="/images/sports-girls-pitch.jpg" crumb="School Life" />

      <section className="section-space bg-white">
        <div className="container-page">
          <SectionTitle eyebrow="Life at Victory SS" title="Where learners grow in every direction." text="A balanced school experience develops fitness, creativity, service and the confidence to lead." centre />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(f => (
              <div key={f.title} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-premium">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-royal/10 text-royal"><f.icon className="h-6 w-6" /></div>
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="Moments" title="A glimpse of school life." text="Real scenes from classrooms, science practicals, sports and student activities at Victory SS." />
            <Link to="/gallery" className="btn-ghost"><Camera className="h-4 w-4" /> Open gallery</Link>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {lifeImages.map((img, i) => (
              <button key={img.id} onClick={() => setIndex(i)} className={`group relative overflow-hidden rounded-2xl ${i === 0 || i === 5 ? 'row-span-2' : ''}`} aria-label={`View ${img.alt}`}>
                <img src={img.src} alt={img.alt} loading="lazy" className={`w-full object-cover object-top transition duration-700 group-hover:scale-105 ${i === 0 || i === 5 ? 'aspect-[3/4]' : 'aspect-square'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 transition group-hover:opacity-100" />
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="overflow-hidden rounded-2xl bg-navy shadow-card">
              <video controls preload="metadata" className="aspect-video w-full object-cover" aria-label="Music, Dance and Drama performance at Victory Secondary School Kassanda (Part 1)">
                <source src="/videos/mdd-performance-1.mp4" type="video/mp4" />
              </video>
              <p className="px-4 py-3 text-xs font-semibold text-white/80">Music, Dance & Drama (MDD) — Highlight 1</p>
            </div>
            <div className="overflow-hidden rounded-2xl bg-navy shadow-card">
              <video controls preload="metadata" className="aspect-video w-full object-cover" aria-label="Music, Dance and Drama performance at Victory Secondary School Kassanda (Part 2)">
                <source src="/videos/mdd-performance-2.mp4" type="video/mp4" />
              </video>
              <p className="px-4 py-3 text-xs font-semibold text-white/80">Music, Dance & Drama (MDD) — Highlight 2</p>
            </div>
            <div className="overflow-hidden rounded-2xl bg-navy shadow-card">
              <div className="relative aspect-video w-full bg-navy">
                {playYt ? (
                  <iframe
                    src="https://www.youtube.com/embed/NBqWGvhzVks?autoplay=1&rel=0"
                    title="Victory Secondary School Dancing Akadodi (MDD)"
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <img src="https://img.youtube.com/vi/NBqWGvhzVks/hqdefault.jpg" alt="Victory Secondary School Dancing Akadodi" loading="lazy" className="h-full w-full object-cover" />
                    <button type="button" onClick={() => setPlayYt(true)} className="group absolute inset-0 grid place-items-center bg-navy/40 transition hover:bg-navy/50" aria-label="Play Victory Secondary School Dancing Akadodi">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy shadow-premium transition group-hover:scale-105"><Play className="ml-0.5 h-5 w-5 fill-current" /></span>
                    </button>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <p className="truncate text-xs font-semibold text-white/80">Victory SS Dancing Akadodi (MDD)</p>
                <a href="https://youtu.be/NBqWGvhzVks?si=Rth_Rwsukal_v4yg" target="_blank" rel="noreferrer" className="shrink-0 text-[11px] font-bold text-gold hover:underline">YouTube</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl bg-navy shadow-card">
              <video controls preload="metadata" className="aspect-video w-full object-cover" aria-label="Prom party celebration at Victory Secondary School Kassanda">
                <source src="/videos/prom-party.mp4" type="video/mp4" />
              </video>
              <p className="px-4 py-3 text-xs font-semibold text-white/80">Prom Party Celebration at Victory SS</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-navy">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Boarding" title="Routine creates room for focus." text="Boarding life is built around safety, study, meals, rest and community." light />
            <div className="mt-6 grid gap-3">
              {['Supervised evening study', 'Structured daily routine', 'Meals and welfare support', 'House and dormitory community', 'Weekend activities and events'].map(x => <div key={x} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70"><ShieldCheck className="h-4 w-4 text-gold" />{x}</div>)}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7">
            <CalendarDays className="h-8 w-8 text-gold" />
            <h3 className="mt-4 text-xl font-bold text-white">A typical day</h3>
            <div className="mt-5 grid gap-3">
              {[['Morning', 'Assembly, lessons and active learning'], ['Midday', 'Meals, practicals and supervised study'], ['Afternoon', 'Lessons, sports, clubs and fieldwork'], ['Evening', 'Preps, house time and rest']].map(([time, text]) => (
                <div key={time} className="flex gap-4 border-b border-white/10 pb-3 last:border-0"><span className="w-20 shrink-0 text-xs font-bold uppercase tracking-wider text-gold">{time}</span><span className="text-sm text-white/60">{text}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page text-center">
          <SectionTitle eyebrow="Get involved" title="Come and see the school for yourself." text="A visit is the best way to understand the environment, meet staff and ask the questions that matter to your family." centre />
          <div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/contact" className="btn-primary">Arrange a visit <ArrowRight className="h-4 w-4" /></Link><Link to="/admissions" className="btn-ghost">Admissions</Link></div>
        </div>
      </section>

      {index !== null && <Lightbox images={lifeImages} index={index} onClose={() => setIndex(null)} onPrev={() => setIndex((index - 1 + lifeImages.length) % lifeImages.length)} onNext={() => setIndex((index + 1) % lifeImages.length)} />}
    </>
  )
}
