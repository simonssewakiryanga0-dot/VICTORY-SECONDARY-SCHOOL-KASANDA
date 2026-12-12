import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, X } from 'lucide-react'

interface SchoolDanceItem {
  id: string
  title: string
  src?: string
  youtubeId?: string
}

export const schoolDanceVideos: SchoolDanceItem[] = [
  { id: 'akadodi', title: 'Victory Dance — Akadodi (MDD)', youtubeId: 'NBqWGvhzVks' },
  { id: 'dance-1', title: 'Victory Dance 1', src: '/videos/victory-dance-1.mp4' },
  { id: 'dance-2', title: 'Victory Dance 2', src: '/videos/victory-dance-2.mp4' },
  { id: 'dance-3', title: 'Victory Dance 3', src: '/videos/victory-dance-3.mp4' },
  { id: 'dance-4', title: 'Victory Dance 4', src: '/videos/victory-dance-4.mp4' },
  { id: 'dance-5', title: 'Victory Dance 5', src: '/videos/victory-dance-5.mp4' },
  { id: 'mdd-1', title: 'MDD Performance 1', src: '/videos/mdd-performance-1.mp4' },
  { id: 'mdd-2', title: 'MDD Performance 2', src: '/videos/mdd-performance-2.mp4' },
  { id: 'prom', title: 'Prom Party', src: '/videos/prom-party.mp4' }
]

export function NativeVideoModal({
  open,
  onClose,
  initialVideoId = 'akadodi'
}: {
  open: boolean
  onClose: () => void
  initialVideoId?: string
}) {
  const [activeId, setActiveId] = useState(initialVideoId)
  const videoRef = useRef<HTMLVideoElement>(null)
  const activeVideo = schoolDanceVideos.find(v => v.id === activeId) || schoolDanceVideos[0]

  useEffect(() => {
    if (open) setActiveId(initialVideoId)
  }, [open, initialVideoId])

  useEffect(() => {
    if (!open) {
      videoRef.current?.pause()
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        videoRef.current?.pause()
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      videoRef.current?.pause()
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const handleClose = () => {
    videoRef.current?.pause()
    onClose()
  }

  const isSquare = !activeVideo.youtubeId

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.24 }}
            onClick={e => e.stopPropagation()}
            style={isSquare ? { maxWidth: 'min(92vw, 520px, 66vh)' } : undefined}
            className={`flex max-h-[92vh] w-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-navy shadow-2xl ${isSquare ? '' : 'max-w-4xl'}`}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Victory Secondary School Kassanda</p>
                <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close video popup"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className={`relative w-full overflow-hidden bg-navy ${isSquare ? 'aspect-square' : 'aspect-video'}`}>
              {activeVideo.youtubeId ? (
                <iframe
                  key={activeVideo.youtubeId}
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={activeVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video
                  key={activeVideo.src}
                  ref={videoRef}
                  src={activeVideo.src}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="border-t border-white/10 px-4 py-3 sm:px-6">
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {schoolDanceVideos.map(v => {
                  const selected = activeVideo.id === v.id
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveId(v.id)}
                      className={`group flex w-28 shrink-0 flex-col overflow-hidden rounded-xl border text-left transition sm:w-32 ${
                        selected ? 'border-gold bg-white/15 ring-1 ring-gold' : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <div className="relative aspect-video w-full bg-navy">
                        {v.youtubeId ? (
                          <img
                            src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`}
                            alt={v.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <video
                            src={`${v.src}#t=0.1`}
                            preload="metadata"
                            muted
                            playsInline
                            className="h-full w-full object-cover"
                          />
                        )}
                        <span className="absolute inset-0 grid place-items-center bg-navy/25">
                          <Play className={`h-4 w-4 fill-current ${selected ? 'text-gold' : 'text-white/90'}`} />
                        </span>
                      </div>
                      <span className={`truncate px-2 py-1.5 text-[11px] font-bold ${selected ? 'text-gold' : 'text-white/75'}`}>
                        {v.title}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function HeroVideoButton({ onOpen }: { onOpen?: () => void }) {
  const [internalOpen, setInternalOpen] = useState(false)
  const handleClick = () => {
    if (onOpen) {
      onOpen()
    } else {
      setInternalOpen(true)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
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

      {!onOpen && <NativeVideoModal open={internalOpen} onClose={() => setInternalOpen(false)} />}
    </>
  )
}
