import { useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import type { ContactPayload } from '../types'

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
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)

  const onSubmit = async (data: ContactPayload) => {
    setSending(true)
    setServerError(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          subject: data.subject.trim(),
          message: data.message.trim()
        })
      })
      const json = await res.json().catch(() => ({}))

      if (!res.ok || !json.success) {
        const firstFieldErr = json.errors ? (Object.values(json.errors)[0] as string) : null
        setServerError(firstFieldErr || json.message || 'Unable to send your enquiry right now. Please try again.')
        return
      }

      setReferenceNumber(json.referenceNumber || 'Received')
      reset()
    } catch {
      setServerError('Network error — unable to reach the server. Please call +256 777 227021 or message us on WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  if (referenceNumber) {
    return (
      <div className="rounded-3xl border border-growth/20 bg-growth/5 p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-growth text-white"><CheckCircle2 className="h-7 w-7" /></div>
        <h3 className="mt-4 text-xl font-bold">Enquiry Sent Successfully</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Thank you for contacting Victory Secondary School Kassanda. Your message has been received (Reference: <strong className="text-navy">{referenceNumber}</strong>) and our team will respond promptly.
        </p>
        <p className="mt-2 text-xs text-slate-500">For urgent matters, call +256 777 227021 or +256 757 941442 (WhatsApp).</p>
        <button type="button" onClick={() => setReferenceNumber(null)} className="btn-primary mt-5">Send another enquiry</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
      {serverError && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold leading-5 text-red-700" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={errors.name?.message}><input {...register('name', { required: 'Please enter your name' })} className="input" placeholder="Your name" /></Field>
        <Field label="Phone number" error={errors.phone?.message}><input {...register('phone', { required: 'Please enter a phone number', minLength: { value: 9, message: 'Enter a valid phone number' } })} className="input" placeholder="+256 ..." /></Field>
      </div>
      <Field label="Email address" error={errors.email?.message}><input type="email" {...register('email', { required: 'Please enter your email', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' } })} className="input" placeholder="you@example.com" /></Field>
      <Field label="Subject" error={errors.subject?.message}><input {...register('subject', { required: 'Please add a subject' })} className="input" placeholder="Admissions, fees, school visit..." /></Field>
      <Field label="Message" error={errors.message?.message}><textarea rows={5} {...register('message', { required: 'Please write your message', minLength: { value: 10, message: 'Please write at least 10 characters' } })} className="input resize-none" placeholder="How can we help?" /></Field>
      <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">{sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}{sending ? 'Sending enquiry...' : 'Send enquiry'}</button>
    </form>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">{label}</span>{children}{error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}</label>
}
