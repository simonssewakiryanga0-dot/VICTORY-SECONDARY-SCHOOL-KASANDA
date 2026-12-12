import { Link } from 'react-router-dom'
import { CheckCircle2, Download, FileText, HelpCircle, Phone, UserPlus } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import Accordion from '../components/Accordion'
import ApplicationForm from '../components/ApplicationForm'
import { schoolInfo } from '../data/schoolInfo'

const steps = [
  { title: 'Explore the school', text: 'Read about our programmes, values, fees and school life. Contact us with any questions.' },
  { title: 'Prepare your documents', text: "Gather the learner's records, identification and previous school information." },
  { title: 'Complete the application', text: 'Use the demonstration form below to see the information the school will need.' },
  { title: 'Speak with admissions', text: 'Once official contacts are confirmed, the school will guide you on interviews, placement and joining.' }
]

const documents = ["Learner's birth certificate or age verification", 'Primary leaving examination results or recent school report', 'Transfer letter from the previous school (where applicable)', 'Passport photographs', 'Parent or guardian identification and contact details', 'Any relevant medical or support information']

const faqs = [
  { q: 'Which levels does the school admit?', a: 'Victory Secondary School is a co-educational day and boarding school admitting both Ordinary Level (O-Level) and Advanced Level (A-Level) learners, including S.5 combinations PCM, PEM, BCM, BAG and GEA. New A-Level combinations coming soon for 2027.' },
  { q: 'Is boarding available?', a: 'Yes, the school offers both day and boarding/hostel pathways for O-Level and A-Level learners.' },
  { q: 'How much are the school fees?', a: 'Termly fees are UGX 200,000 (O-Level Day), UGX 430,000 (O-Level Boarding), UGX 250,000 (A-Level Day) and UGX 470,000 (A-Level Hostel / Boarding), plus a one-time UGX 25,000 registration fee.' },
  { q: 'What documents are required?', a: "The expected documents are listed above. The school may request additional records depending on the learner's level and previous school." },
  { q: 'Can I submit the application online?', a: "You can preview and prepare your application using the form below. For immediate admission assistance, contact the school on +256 777 227021 or +256 757 941442 (WhatsApp), or email kassandavictoryss@gmail.com." },
  { q: 'Can I visit the school?', a: 'Yes! Visit us in Kassanda District town, near Kyato Hotel, approximately 20 km from Myanzi (P.O. Box 24, Kassanda, Uganda), or call +256 777 227021 / +256 757 941442 to arrange a visit.' }
]

export default function Admissions() {
  return (
    <>
      <PageHero eyebrow="Admissions" title="A clear path to joining Victory SS." text="Understand the requirements, prepare the right documents and start a demonstration application." image="/images/compound-students.jpg" crumb="Admissions" />

      <section className="section-space bg-white">
        <div className="container-page">
          <SectionTitle eyebrow="How to apply" title="Four simple steps." centre />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="relative rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
                <span className="font-display text-4xl font-extrabold text-royal/10">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="card">
            <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-royal/10 text-royal"><FileText className="h-5 w-5" /></div><h2 className="text-2xl font-bold">Required documents</h2></div>
            <ul className="mt-5 grid gap-3">{documents.map(d => <li key={d} className="flex gap-3 text-sm leading-6 text-slate-600"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-growth" />{d}</li>)}</ul>
            <button onClick={() => { const blob = new Blob([`VICTORY SECONDARY SCHOOL KASSANDA\nAdmissions checklist (demonstration)\n\n${documents.map(d => '- ' + d).join('\n')}\n\nConfirm requirements with the school before submitting.`], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'victory-ss-admissions-checklist.txt'; a.click(); }} className="btn-ghost mt-6"><Download className="h-4 w-4" /> Download checklist</button>
          </div>
          <div className="rounded-[2rem] bg-navy p-7 text-white sm:p-9">
            <UserPlus className="h-8 w-8 text-gold" />
            <h2 className="mt-4 text-2xl font-extrabold text-white">Admission requirements</h2>
            <div className="mt-4 grid gap-3 text-sm leading-6 text-white/65">
              <p>Entry is subject to available places, satisfactory previous school records and the school's admission procedures.</p>
              <p>O-Level applicants should present completed primary education or equivalent records. A-Level applicants should present appropriate lower-secondary results.</p>
              <p>All requirements and cut-offs must be confirmed by school administration. This page does not promise admission.</p>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-gold"><HelpCircle className="h-4 w-4" /> Need to speak to someone?</div>
              <p className="mt-2 text-xs leading-5 text-white/65">Call {schoolInfo.phone}, WhatsApp {schoolInfo.whatsappDisplay}, or email {schoolInfo.email}.</p>
              <Link to="/contact" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-white"><Phone className="h-4 w-4" /> Contact the school</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="section-space bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionTitle eyebrow="Student application" title="Apply online for 2027 admissions." text="Submit your learner's details directly to Victory Secondary School Kassanda and receive an instant application reference number." />
            <div className="mt-6 rounded-2xl border border-royal/15 bg-slate-50 p-5 text-sm leading-6 text-slate-600">Once submitted, you will receive a unique <strong className="text-navy">VSS-2027-XXXX</strong> reference number. Keep it safe for follow-up with our admissions office.</div>
          </div>
          <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-card sm:p-8"><ApplicationForm /></div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
          <SectionTitle eyebrow="Admissions FAQ" title="Common questions, answered." text="Still unsure? Use the contact page to record an enquiry for the school." />
          <Accordion items={faqs} />
        </div>
      </section>
    </>
  )
}
