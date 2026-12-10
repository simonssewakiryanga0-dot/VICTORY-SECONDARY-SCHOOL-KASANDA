import { useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import type { ApplicationPayload, ApplicationSubmission } from '../types'
import { aLevelCombinations, aLevelCombinationsNote } from '../data/academics'
import { formatUGX, getTermFeeAmount, registrationFee } from '../data/fees'

export default function ApplicationForm() {
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<ApplicationPayload>({
    defaultValues: {
      studentName: '',
      dateOfBirth: '',
      gender: '',
      level: 'O-Level',
      combination: '',
      parentName: '',
      relationship: '',
      phone: '',
      email: '',
      district: '',
      previousSchool: '',
      boarding: 'Day',
      notes: ''
    }
  })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const level = watch('level')
  const boarding = watch('boarding')
  const estimatedTermFee = getTermFeeAmount(level, boarding)

  const onSubmit = (data: ApplicationPayload) => {
    setSending(true)
    const submission: ApplicationSubmission = {
      ...data,
      studentName: data.studentName.trim(),
      parentName: data.parentName.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      district: data.district.trim(),
      previousSchool: data.previousSchool.trim(),
      combination: data.level === 'A-Level' ? (data.combination || '') : '',
      notes: data.notes?.trim() || '',
      registrationFeeUGX: registrationFee.amount,
      estimatedTermFeeUGX: getTermFeeAmount(data.level, data.boarding),
      reference: `VSS-${Date.now()}`,
      createdAt: new Date().toISOString()
    }

    setTimeout(() => {
      const existing: ApplicationSubmission[] = JSON.parse(localStorage.getItem('vss-applications') || '[]')
      localStorage.setItem('vss-applications', JSON.stringify([...existing, submission]))
      setSending(false)
      setSent(true)
      reset()
    }, 900)
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-growth/20 bg-growth/5 p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-growth text-white"><CheckCircle2 className="h-7 w-7" /></div>
        <h3 className="mt-4 text-xl font-bold">Application saved for demonstration</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">Your details were stored locally in this browser pending backend activation. To complete admission now, call +256 777 227021 or +256 757 941442 (WhatsApp), or email kassandavictoryss@gmail.com.</p>
        <button onClick={() => setSent(false)} className="btn-primary mt-5">Start another application</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Student full name" error={errors.studentName?.message}><input {...register('studentName', { required: 'Student name is required' })} className="input" placeholder="Learner's full name" /></Field>
        <Field label="Date of birth" error={errors.dateOfBirth?.message}><input type="date" {...register('dateOfBirth', { required: 'Date of birth is required' })} className="input" /></Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Gender" error={errors.gender?.message}><select {...register('gender', { required: 'Please select' })} className="input"><option value="">Select</option><option value="Female">Female</option><option value="Male">Male</option></select></Field>
        <Field label="Level applying for" error={errors.level?.message}><select {...register('level', { required: true })} className="input"><option value="O-Level">O-Level</option><option value="A-Level">A-Level (S.5 — 2027 Intake)</option></select></Field>
      </div>
      {level === 'A-Level' && (
        <Field label="Preferred A-Level combination" error={errors.combination?.message}>
          <select {...register('combination', { required: 'Please select an A-Level combination' })} className="input">
            <option value="">Select combination</option>
            {aLevelCombinations.map(c => (
              <option key={c.code} value={c.code}>{c.code} — {c.subjects} ({c.pathways})</option>
            ))}
            <option value="Undecided">Undecided / Interested in new 2027 combinations</option>
          </select>
          <span className="mt-1 block text-[11px] font-medium text-slate-500">{aLevelCombinationsNote}</span>
        </Field>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Parent / guardian name" error={errors.parentName?.message}><input {...register('parentName', { required: 'Parent or guardian is required' })} className="input" /></Field>
        <Field label="Relationship" error={errors.relationship?.message}><select {...register('relationship', { required: 'Please select' })} className="input"><option value="">Select</option><option value="Mother">Mother</option><option value="Father">Father</option><option value="Guardian">Guardian</option><option value="Other">Other</option></select></Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone number" error={errors.phone?.message}><input {...register('phone', { required: 'Phone number is required', minLength: { value: 9, message: 'Enter a valid phone number' } })} className="input" placeholder="+256 ..." /></Field>
        <Field label="Email address" error={errors.email?.message}><input type="email" {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} className="input" /></Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="District" error={errors.district?.message}><input {...register('district', { required: 'District is required' })} className="input" placeholder="e.g. Kassanda" /></Field>
        <Field label="Previous school" error={errors.previousSchool?.message}><input {...register('previousSchool', { required: 'Previous school is required' })} className="input" /></Field>
      </div>
      <Field label="Day or boarding" error={errors.boarding?.message}>
        <select {...register('boarding', { required: true })} className="input">
          <option value="Day">Day Scholar</option>
          <option value="Boarding">{level === 'A-Level' ? 'Hostel / Boarding' : 'Boarding'}</option>
        </select>
      </Field>
      <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-600">
        <strong className="text-navy">Estimated fees ({level} · {boarding === 'Boarding' && level === 'A-Level' ? 'Hostel / Boarding' : boarding}):</strong> {formatUGX(estimatedTermFee)} / term + {formatUGX(registrationFee.amount)} one-time registration fee.
      </div>
      <Field label="Anything else we should know? (optional)"><textarea rows={3} {...register('notes')} className="input resize-none" placeholder="Support needs, questions or additional information" /></Field>
      <p className="rounded-xl bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-800">Frontend preview: submissions are stored locally in this browser until the backend API is connected.</p>
      <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">{sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}{sending ? 'Saving application...' : 'Submit application'}</button>
    </form>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">{label}</span>{children}{error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}</label>
}
