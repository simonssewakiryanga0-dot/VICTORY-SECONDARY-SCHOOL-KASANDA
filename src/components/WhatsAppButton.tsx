import { MessageCircle } from 'lucide-react'
import { getWhatsAppHref } from '../data/schoolInfo'

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppHref('Hello Victory Secondary School, I would like to inquire about admissions.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Victory Secondary School on WhatsApp"
      title="WhatsApp Victory Secondary School"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-growth px-4 text-sm font-bold text-white shadow-premium transition hover:-translate-y-0.5 hover:bg-green-800 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
