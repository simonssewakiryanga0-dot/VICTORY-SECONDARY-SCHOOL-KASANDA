import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Play, X } from 'lucide-react'
import { schoolInfo } from '../data/schoolInfo'

const YOUTUBE_ID = 'NBqWGvhzVks'

export default function HeroVideoButton() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Play Victory Secondary School Akadodi dance video"
        className="group relative grid h-[196px] w-[196px] shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-none sm:h-[224px] sm:w-[224px]"
      >
        {/* Expanding purple pulse rings behind the button */}
        <span
          aria-hidden="true"
          className="vss-pulse-1 pointer-events-none absolute h-[112px] w-[112px] rounded-full bg-[#7C3AED]/45 sm:h-[132px] sm:w-[132px]"
        />
        <span
          aria-hidden="true"
          className="vss-pulse-2 pointer-events-none absolute h-[112px] w-[112px] rounded-full bg-[#7C3AED]/30 sm:h-[132px] sm:w-[132px]"
        />

        {/* Ambient purple halo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-[144px] w-[144px] rounded-full bg-[#7C3AED]/25 blur-2xl transition duration-500 group-hover:scale-110 group-hover:bg-[#7C3AED]/45 sm:h-[168px] sm:w-[168px]"
        />

        {/* Continuous smooth clockwise rotating circular text (speeds up smoothly on hover with zero jump) */}
        <div aria-hidden="true" className="vss-orbit-slow pointer-events-none absolute inset-0">
          <div className="vss-orbit-boost h-full w-full">
            <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible drop-shadow-[0_2px_6px_rgba(11,31,58,0.85)]">
              <defs>
                <path
                  id="vss-hero-text-circle"
                  d="M 120, 120 m -92, 0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"
                />
              </defs>
              <text
                fill="#FFFFFF"
                fontSize="13.2"
                fontWeight="800"
                letterSpacing="3.45"
                className="font-display uppercase"
              >
                <textPath href="#vss-hero-text-circle" startOffset="0%">
                  VICTORY SECONDARY SCHOOL • VICTORY DANCE •
                </textPath>
              </text>
            </svg>
          </div>
        </div>

        {/* Rich purple gradient play core (128px–136px desktop, responsive mobile) */}
        <span
          className="relative z-10 grid h-[108px] w-[108px] place-items-center rounded-full border border-white/25 bg-gradient-to-br from-[#7C3AED] to-[#4C1D95] text-white shadow-[0_0_42px_rgba(124,58,237,0.7),0_18px_38px_-10px_rgba(76,29,149,0.85)] transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_68px_rgba(124,58,237,0.95),0_20px_50px_-8px_rgba(124,58,237,0.85)] sm:h-[132px] sm:w-[132px]"
        >
          <span className="pointer-events-none absolute inset-1.5 rounded-full border border-white/20" />
          <Play className="ml-1.5 h-11 w-11 fill-white text-white drop-shadow sm:h-12 sm:w-12" />
        </span>
      </button>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Victory Secondary School Dance Video"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.24 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-navy shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Victory Secondary School Kassanda</p>
                  <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">Victory Dance — Akadodi Performance (MDD)</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close video popup"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1`}
                  title="Victory Secondary School Dancing Akadodi"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs text-white/60 sm:px-6">
                <span>Press Esc or click outside to close and pause the video.</span>
                <a
                  href={schoolInfo.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-gold transition hover:text-gold-light"
                >
                  Open on YouTube <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
