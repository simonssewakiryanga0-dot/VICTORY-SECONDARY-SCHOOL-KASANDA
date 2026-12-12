import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Download, Info } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import FeeCard from '../components/FeeCard'
import Modal from '../components/Modal'
import Accordion from '../components/Accordion'
import { feeCategories, feeFaqs, feeTerms, formatUGX, registrationFee } from '../data/fees'
import { schoolInfo } from '../data/schoolInfo'

export default function Fees() {
  const [term, setTerm] = useState<string>(feeTerms[0])
  const [modal, setModal] = useState<string | null>(null)
  const selected = feeCategories.find(f => f.id === modal)

  const downloadGuide = () => {
    const lines = [
      'VICTORY SECONDARY SCHOOL KASSANDA',
      `${schoolInfo.poBox} · Tel: ${schoolInfo.phone}`,
      `Email: ${schoolInfo.email}`,
      '',
      `SCHOOL FEES STRUCTURE (${term})`,
      `Registration Fee (one-time): ${formatUGX(registrationFee.amount)}`,
      '',
      ...feeCategories.map(f => `${f.name}: ${formatUGX(f.amount)} per term`),
      '',
      `For official payment details, contact the bursar on ${schoolInfo.phone} or WhatsApp ${schoolInfo.whatsappDisplay}.`
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `victory-ss-fees-${term.replace(' ', '-').toLowerCase()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <PageHero eyebrow="School fees & accommodation" title="Clear information for confident planning." text="Review our O-Level and A-Level day and boarding termly fees, plus the one-time registration fee." image="/images/compound-main.jpg" crumb="Fees" />

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="Fee structure" title="Choose a term to view fees." text="All amounts are shown in Ugandan Shillings (UGX). Both O-Level and A-Level day and boarding pathways are listed below." />
            <div className="flex rounded-full border border-slate-200 bg-slate-50 p-1" role="group" aria-label="Select term">
              {feeTerms.map(t => <button key={t} onClick={() => setTerm(t)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${term === t ? 'bg-royal text-white shadow-sm' : 'text-slate-500 hover:text-navy'}`}>{t}</button>)}
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {feeCategories.map(f => <FeeCard key={f.id} fee={f} term={term} onDetails={() => setModal(f.id)} />)}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="flex items-center gap-3"><Info className="h-5 w-5 text-royal" /><p className="text-sm text-slate-600">Need a summary to share with family? Download the Victory S.S. fee guide.</p></div>
            <button onClick={downloadGuide} className="btn-ghost !py-2.5"><Download className="h-4 w-4" /> Download fee guide</button>
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page">
          <SectionTitle eyebrow="Day vs boarding" title="Compare the two pathways." text="Both pathways include the full academic programme. Boarding and hostel options add accommodation, meals and residential supervision." centre />
          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card">
            <div className="grid grid-cols-3 bg-navy text-white">
              <div className="p-3 text-xs font-bold sm:p-5 sm:text-sm">Cost area</div>
              <div className="border-l border-white/10 p-3 text-center text-xs font-bold sm:p-5 sm:text-sm">Day</div>
              <div className="border-l border-white/10 p-3 text-center text-xs font-bold sm:p-5 sm:text-sm">Boarding / Hostel</div>
            </div>
            {[
              ['Tuition & programme', 'Included', 'Included'],
              ['Accommodation', 'Not included', 'Included'],
              ['Meals', 'Not included', 'Included'],
              ['Supervised study', 'School day', 'Extended'],
              ['O-Level termly fee', formatUGX(200000), formatUGX(430000)],
              ['A-Level termly fee', formatUGX(250000), formatUGX(470000)],
              ['Registration fee (one-time)', formatUGX(registrationFee.amount), formatUGX(registrationFee.amount)]
            ].map((row, i) => (
              <div key={row[0]} className={`grid grid-cols-3 text-xs sm:text-sm ${i % 2 ? 'bg-slate-50' : 'bg-white'}`}>
                <div className="p-3 font-semibold text-navy sm:p-5">{row[0]}</div>
                <div className="border-l border-slate-100 p-3 text-center text-slate-600 sm:p-5">{row[1]}</div>
                <div className="border-l border-slate-100 p-3 text-center font-semibold text-royal sm:p-5">{row[2]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <SectionTitle eyebrow="Registration" title="One-time admission registration fee." text="Payable once when enrolling a new learner at Victory Secondary School." centre />
          <div className="mx-auto mt-9 max-w-xl">
            <div className="rounded-3xl border border-royal/20 bg-slate-50 p-7 text-center shadow-card">
              <div className="inline-flex items-center gap-2 rounded-full bg-growth/10 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-growth"><CheckCircle2 className="h-4 w-4" /> One-time charge</div>
              <p className="mt-4 font-display text-4xl font-extrabold text-navy">{formatUGX(registrationFee.amount)}</p>
              <p className="mt-2 text-base font-bold text-navy">{registrationFee.label}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{registrationFee.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
          <SectionTitle eyebrow="Fee FAQ" title="Questions parents ask." text={`For an official statement, contact the school bursar on ${schoolInfo.phone}.`} />
          <Accordion items={feeFaqs} />
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="rounded-[2rem] bg-gradient-to-br from-royal to-navy p-8 text-white sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div><p className="text-xs font-bold uppercase tracking-widest text-gold">Accommodation</p><h2 className="mt-3 text-3xl font-extrabold text-white">A settled boarding environment helps learners focus.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-white/65">The boarding pathway is designed around routine, supervision, meals and study time. Visit the school to see the facilities and ask about current availability.</p></div>
              <Link to="/contact" className="btn-gold whitespace-nowrap">Arrange a visit <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <Modal open={!!modal} onClose={() => setModal(null)} title={selected ? `${selected.name} fee details` : 'Fee details'}>
        {selected && (
          <div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{selected.level} · {term}</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-navy">{formatUGX(selected.amount)}</p>
              <p className="mt-1 text-xs text-slate-500">Per term · Plus one-time {formatUGX(registrationFee.amount)} registration fee for new students.</p>
            </div>
            <h4 className="mt-5 text-sm font-bold">Included in this pathway</h4>
            <ul className="mt-2 grid gap-2">{selected.includes.map(x => <li key={x} className="flex gap-2 text-sm text-slate-600"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-growth" />{x}</li>)}</ul>
            <div className="mt-5 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">Need payment guidance? Call {schoolInfo.phone} or email {schoolInfo.email}.</div>
            <button onClick={downloadGuide} className="btn-primary mt-5 w-full"><Download className="h-4 w-4" /> Download guide</button>
          </div>
        )}
      </Modal>
    </>
  )
}
