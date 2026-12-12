import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryImage } from '../types'

export default function Lightbox({ images, index, onClose, onPrev, onNext }: { images: GalleryImage[]; index: number; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose, onPrev, onNext])
  const image = images[index]
  if (!image) return null
  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-navy/95 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label="Image viewer">
      <div className="flex items-center justify-between text-white">
        <p className="text-sm font-semibold">{index + 1} / {images.length} · {image.title}</p>
        <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close gallery"><X className="h-5 w-5" /></button>
      </div>
      <div className="relative flex flex-1 items-center justify-center py-4">
        <button onClick={onPrev} className="absolute left-0 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-4" aria-label="Previous image"><ChevronLeft className="h-6 w-6" /></button>
        <img src={image.src} alt={image.alt} className="max-h-[82vh] max-w-full rounded-2xl object-contain shadow-2xl" />
        <button onClick={onNext} className="absolute right-0 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-4" aria-label="Next image"><ChevronRight className="h-6 w-6" /></button>
      </div>
      <p className="text-center text-xs text-white/60">{image.title} — {image.category}</p>
    </div>
  )
}
