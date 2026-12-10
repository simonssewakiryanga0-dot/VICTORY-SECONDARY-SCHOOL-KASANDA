import { useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import type { ContactPayload, ContactSubmission } from '../types'

export default function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactPayload>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    }
  })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const onSubmit = (data: ContactPayload) => {
    setSending(true)
    const submission: ContactSubmission = {
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      subject: data.subject.trim(),
      message: data.message.trim(),
      reference: `ENQ-${Date.now()}`,
      createdAt: new Date().toISOString()
    }

    setTimeout(() => {
      const existing: ContactSubmission[] = JSON.parse(localStorage.getItem('vss-contact-enquiries') || '[]')
      localStorage.setItem('vss-contact-enquiries', JSON.stringify([...existing, submission]))
      setSending(false)
      setSent(true)
      reset()
    }, 700)
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-growth/20 bg-growth/5 p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-growth text-white"><CheckCircle2 className="h-7 w-7" /></div>
        <h3 className="mt-4 text-xl font-bold">Enquiry saved in this browser</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">Your enquiry is saved locally pending backend activation. For an immediate response, call +256 777 227021 or +256 757 941442 (WhatsApp), or email kassandavictoryss@gmail.com.</p>
        <button onClick={() => setSent(false)} className="btn-primary mt-5">Send another enquiry</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={errors.name?.message}><input {...register('name', { required: 'Please enter your name' })} className="input" placeholder="Your name" /></Field>
        <Field label="Phone number" error={errors.phone?.message}><input {...register('phone', { required: 'Please enter a phone number', minLength: { value: 9, message: 'Enter a valid phone number' } })} className="input" placeholder="+256 ..." /></Field>
      </div>
      <Field label="Email address" error={errors.email?.message}><input type="email" {...register('email', { required: 'Please enter your email', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' } })} className="input" placeholder="you@example.com" /></Field>
      <Field label="Subject" error={errors.subject?.message}><input {...register('subject', { required: 'Please add a subject' })} className="input" placeholder="Admissions, fees, school visit..." /></Field>
      <Field label="Message" error={errors.message?.message}><textarea rows={5} {...register('message', { required: 'Please write your message', minLength: { value: 10, message: 'Please write at least 10 characters' } })} className="input resize-none" placeholder="How can we help?" /></Field>
      <p className="rounded-xl bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-800">Frontend preview: submissions are stored locally in this browser until the backend API is connected.</p>
      <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">{sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}{sending ? 'Saving...' : 'Send enquiry'}</button>
    </form>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">{label}</span>{children}{error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}</label>
}
