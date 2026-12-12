

import { useMemo, useRef, useState } from 'react'
import { Camera, Film, Play } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import Lightbox from '../components/Lightbox'
import { galleryCategories, galleryImages, galleryVideos } from '../data/gallery'
import type { GalleryVideo } from '../types'

function VideoCard({ video }: { video: GalleryVideo }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const handlePlay = () => {
    setPlaying(true)
    if (!video.youtubeId) {
      videoRef.current?.play().catch(() => { })
    }
  }

  return (
    <div id={video.youtubeId ? `video-${video.youtubeId}` : undefined} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
      <div className="relative aspect-video w-full bg-navy">
        {video.youtubeId ? (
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
      </div>
    </div>
  )
}

export default function GalleryPage() {
  const [category, setCategory] = useState<string>('All')
  const [index, setIndex] = useState<number | null>(null)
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
              {images.length} {images.length === 1 ? 'photo' : 'photos'}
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
            title="School Videos"
            text="Click the play button on any video to watch MDD performances and school celebrations."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {videos.map(v => <VideoCard key={v.id} video={v} />)}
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
    </>
  )
}
