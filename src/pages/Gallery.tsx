import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, ExternalLink, Film, Play, X } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import Lightbox from '../components/Lightbox'
import TikTokIcon from '../components/TikTokIcon'
import { galleryCategories, galleryImages, galleryVideos } from '../data/gallery'
import type { GalleryVideo } from '../types'

function VideoCard({ video, onOpenTikTok }: { video: GalleryVideo; onOpenTikTok: (v: GalleryVideo) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const handlePlay = () => {
    if (video.tiktokId) {
      onOpenTikTok(video)
      return
    }
    setPlaying(true)
    if (!video.youtubeId) {
      videoRef.current?.play().catch(() => { })
    }
  }

  return (
    <div id={video.youtubeId ? `video-${video.youtubeId}` : undefined} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-premium">
      <div className="relative aspect-video w-full bg-navy">
        {video.tiktokId ? (
          <>
            <img
              src={video.poster || '/images/prom-party-1.jpg'}
              alt={video.title}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
            <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
              <TikTokIcon className="h-3 w-3 text-gold" /> TikTok
            </span>
          </>
        ) : video.youtubeId ? (
          playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <img
              src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt={video.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )
        ) : (
          <video
            ref={videoRef}
            controls={playing}
            preload="metadata"
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => { if (videoRef.current?.currentTime === 0) setPlaying(false) }}
            onEnded={() => setPlaying(false)}
            className="h-full w-full object-cover"
            aria-label={video.title}
          >
            <source src={video.src} type="video/mp4" />
          </video>
        )}
        {!playing && (
          <button
            type="button"
            onClick={handlePlay}
            className="group absolute inset-0 grid place-items-center bg-navy/40 transition hover:bg-navy/50"
            aria-label={`Play ${video.title}`}
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-navy shadow-premium transition group-hover:scale-105">
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </span>
          </button>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 p-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-navy">{video.title}</p>
          <p className="mt-0.5 text-xs font-semibold text-royal">{video.category}</p>
        </div>
        {video.youtubeId && (
          <a
            href={video.youtubeUrl || `https://youtu.be/${video.youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-bold text-navy transition hover:bg-royal hover:text-white"
          >
            YouTube
          </a>
        )}
        {video.tiktokUrl && (
          <a
            href={video.tiktokUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-bold text-navy transition hover:bg-navy hover:text-white"
          >
            <TikTokIcon className="h-3 w-3" /> TikTok
          </a>
        )}
      </div>
    </div>
  )
}

function TikTokModal({ video, onClose }: { video: GalleryVideo | null; onClose: () => void }) {
  useEffect(() => {
    if (!video) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [video, onClose])

  return (
    <AnimatePresence>
      {video && video.tiktokId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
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
            className="flex max-h-[92vh] w-full max-w-[400px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-navy shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                  <TikTokIcon className="h-3 w-3" /> {video.category}
                </p>
                <h3 className="truncate font-display text-sm font-bold text-white">{video.title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative h-[68vh] min-h-[420px] max-h-[640px] w-full bg-black">
              <iframe
                src={`https://www.tiktok.com/embed/v2/${video.tiktokId}`}
                title={video.title}
                className="h-full w-full"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs text-white/60">
              <span>Press Esc or tap outside to close</span>
              {video.tiktokUrl && (
                <a
                  href={video.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-bold text-gold transition hover:text-gold-light"
                >
                  Open in TikTok <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function GalleryPage() {
  const [category, setCategory] = useState<string>('All')
  const [index, setIndex] = useState<number | null>(null)
  const [activeTikTok, setActiveTikTok] = useState<GalleryVideo | null>(null)

  const images = useMemo(
    () => (category === 'All' ? galleryImages : galleryImages.filter(i => i.category === category)),
    [category]
  )
  const videos = useMemo(
    () => (category === 'All' || !galleryVideos.some(v => v.category === category) ? galleryVideos : galleryVideos.filter(v => v.category === category)),
    [category]
  )

  return (
    <>
      <PageHero eyebrow="Gallery" title="A visual journey through school life." text="Explore our school compound, O-Level and A-Level learners, sports, MDD, prom party and celebrations." image="/images/students-studying.jpg" crumb="Gallery" />

      <section className="section-space bg-white">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
              {galleryCategories.map(c => (
                <button
                  key={c}
                  onClick={() => { setCategory(c); setIndex(null) }}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${category === c ? 'bg-royal text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:text-navy'}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold text-slate-500">
              {images.length} {images.length === 1 ? 'photo' : 'photos'} · {videos.length} {videos.length === 1 ? 'video' : 'videos'}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <Camera className="h-4 w-4 shrink-0 text-royal" />
            Official photographs from Victory Secondary School Kassanda. Click any photo to view full size.
          </div>

          {images.length > 0 ? (
            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setIndex(i)}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-premium"
                  aria-label={`Open ${img.title}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="truncate text-xs font-bold text-navy sm:text-sm">{img.title}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-400">{img.category}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-slate-200 p-10 text-center">
              <Film className="mx-auto h-7 w-7 text-royal" />
              <p className="mt-3 font-bold text-navy">{category} highlights are featured in the School Videos section below.</p>
              <a href="#school-videos" className="mt-3 inline-block text-sm font-bold text-royal hover:underline">Jump to School Videos</a>
            </div>
          )}
        </div>
      </section>

      <section id="school-videos" className="section-space bg-slate-50">
        <div className="container-page">
          <SectionTitle
            eyebrow="Watch"
            title={category === 'Prom Party' ? 'Prom Party Videos' : category === 'MDD' ? 'MDD Videos' : 'School Videos'}
            text="Click the play button on any video to watch MDD performances, Prom Party reels and school celebrations."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {videos.map(v => <VideoCard key={v.id} video={v} onOpenTikTok={setActiveTikTok} />)}
          </div>
        </div>
      </section>

      {index !== null && (
        <Lightbox
          images={images}
          index={index}
          onClose={() => setIndex(null)}
          onPrev={() => setIndex((index - 1 + images.length) % images.length)}
          onNext={() => setIndex((index + 1) % images.length)}
        />
      )}

      <TikTokModal video={activeTikTok} onClose={() => setActiveTikTok(null)} />
    </>
  )
}
