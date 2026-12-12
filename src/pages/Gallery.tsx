import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, ChevronLeft, ChevronRight, Film, Play, X } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import Lightbox from '../components/Lightbox'
import { galleryCategories, galleryImages, galleryVideos } from '../data/gallery'
import type { GalleryVideo } from '../types'

function VideoCard({ video, onOpen }: { video: GalleryVideo; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-premium"
      aria-label={`Play ${video.title}`}
    >
      <div className="relative aspect-video w-full bg-navy">
        {video.youtubeId ? (
          <img
            src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
            alt={video.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <video
            src={`${video.src}#t=0.1`}
            preload="metadata"
            muted
            playsInline
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            aria-label={video.title}
          />
        )}
        <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur">
          <Film className="h-3 w-3" /> {video.category}
        </span>
        <span className="absolute inset-0 grid place-items-center bg-navy/25 transition group-hover:bg-navy/40">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-navy shadow-premium transition group-hover:scale-110">
            <Play className="ml-0.5 h-6 w-6 fill-current" />
          </span>
        </span>
      </div>
      <div className="p-4">
        <p className="truncate text-sm font-bold text-navy">{video.title}</p>
        <p className="mt-0.5 text-xs font-semibold text-royal">{video.category}</p>
      </div>
    </button>
  )
}

function InlineVideoModal({
  videos,
  index,
  onClose,
  onPrev,
  onNext
}: {
  videos: GalleryVideo[]
  index: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const video = index !== null ? videos[index] : null

  useEffect(() => {
    if (!video) {
      videoRef.current?.pause()
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        videoRef.current?.pause()
        onClose()
      }
      if (e.key === 'ArrowLeft' && videos.length > 1) onPrev()
      if (e.key === 'ArrowRight' && videos.length > 1) onNext()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      videoRef.current?.pause()
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [video, videos.length, onClose, onPrev, onNext])

  const handleClose = () => {
    videoRef.current?.pause()
    onClose()
  }

  const isSquare = Boolean(video && !video.youtubeId)

  return (
    <AnimatePresence>
      {video && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.24 }}
            onClick={e => e.stopPropagation()}
            style={isSquare ? { maxWidth: 'min(92vw, 540px, 72vh)' } : undefined}
            className={`w-full overflow-hidden rounded-3xl border border-white/15 bg-navy shadow-2xl ${isSquare ? '' : 'max-w-4xl'}`}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                  {video.category} · {index + 1} / {videos.length}
                </p>
                <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">{video.title}</h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close video"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className={`relative w-full overflow-hidden bg-navy ${isSquare ? 'aspect-square' : 'aspect-video'}`}>
              {video.youtubeId ? (
                <iframe
                  key={video.youtubeId}
                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={video.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <video
                  key={video.src}
                  ref={videoRef}
                  src={video.src}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {videos.length > 1 && (
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/20 sm:px-4"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous video
                </button>
                {!isSquare && <span className="hidden text-xs text-white/50 sm:inline">Use ← / → keys or Esc to close</span>}
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/20 sm:px-4"
                >
                  Next video <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function GalleryPage() {
  const [category, setCategory] = useState<string>('All')
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const [videoIndex, setVideoIndex] = useState<number | null>(null)

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: galleryImages.length + galleryVideos.length
    }
    for (const c of galleryCategories) {
      if (c === 'All') continue
      counts[c] =
        galleryImages.filter(i => i.category === c).length +
        galleryVideos.filter(v => v.category === c).length
    }
    return counts
  }, [])

  const images = useMemo(
    () => (category === 'All' ? galleryImages : galleryImages.filter(i => i.category === category)),
    [category]
  )

  const videos = useMemo(
    () => (category === 'All' ? galleryVideos : galleryVideos.filter(v => v.category === category)),
    [category]
  )

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A visual journey through school life."
        text="Explore our school compound, O-Level and A-Level learners, sports, MDD, prom party and celebrations."
        image="/images/students-studying.jpg"
        crumb="Gallery"
      />

      <section className="border-b border-slate-100 bg-white py-8">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
              {galleryCategories.map(c => (
                <button
                  key={c}
                  onClick={() => {
                    setCategory(c)
                    setPhotoIndex(null)
                    setVideoIndex(null)
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                    category === c ? 'bg-royal text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:text-navy'
                  }`}
                >
                  <span>{c}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      category === c ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                    }`}
                  >
                    {categoryCounts[c] ?? 0}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold text-slate-500">
              {images.length} {images.length === 1 ? 'photo' : 'photos'}
              {videos.length > 0 && ` · ${videos.length} ${videos.length === 1 ? 'video' : 'videos'}`}
            </p>
          </div>
        </div>
      </section>

      {images.length > 0 && (
        <section className="section-space bg-white">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionTitle
                eyebrow="Photos"
                title={category === 'All' ? 'School Photos' : `${category} Photos`}
                text="Official photographs from Victory Secondary School Kassanda. Click any photo to open full size."
              />
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600">
                <Camera className="h-4 w-4 text-royal" />
                {images.length} {images.length === 1 ? 'photo' : 'photos'}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setPhotoIndex(i)}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-premium"
                  aria-label={`Open ${img.title}`}
                >
                  <div className={img.fullFit ? 'w-full overflow-hidden bg-slate-50' : 'aspect-[4/3] w-full overflow-hidden bg-slate-100'}>
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className={
                        img.fullFit
                          ? 'h-auto w-full object-contain transition duration-700 group-hover:scale-[1.03]'
                          : 'h-full w-full object-cover object-top transition duration-700 group-hover:scale-105'
                      }
                    />
                  </div>
                  <div className="p-3">
                    <p className="truncate text-xs font-bold text-navy sm:text-sm">{img.title}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-400">{img.category}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {videos.length > 0 && (
        <section id="school-videos" className={`section-space ${images.length > 0 ? 'bg-slate-50' : 'bg-white'}`}>
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionTitle
                eyebrow="Watch"
                title={category === 'All' ? 'School Videos' : `${category} Videos`}
                text="Click any video to watch directly on our website with play, pause, volume and fullscreen controls."
              />
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm">
                <Film className="h-4 w-4 text-royal" />
                {videos.length} {videos.length === 1 ? 'video' : 'videos'}
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((v, i) => (
                <VideoCard key={v.id} video={v} onOpen={() => setVideoIndex(i)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {photoIndex !== null && (
        <Lightbox
          images={images}
          index={photoIndex}
          onClose={() => setPhotoIndex(null)}
          onPrev={() => setPhotoIndex((photoIndex - 1 + images.length) % images.length)}
          onNext={() => setPhotoIndex((photoIndex + 1) % images.length)}
        />
      )}

      <InlineVideoModal
        videos={videos}
        index={videoIndex}
        onClose={() => setVideoIndex(null)}
        onPrev={() => setVideoIndex(v => (v === null ? null : (v - 1 + videos.length) % videos.length))}
        onNext={() => setVideoIndex(v => (v === null ? null : (v + 1) % videos.length))}
      />
    </>
  )
}
