import { useEffect, useState, type CSSProperties } from 'react'
import './Loader.css'

export interface OrbitRingConfig {
  id: 'inner' | 'middle' | 'outer'
  emojis: readonly string[]
}

export interface LoaderProps {
  /** Minimum time in milliseconds the preloader stays visible (default: 6500ms). */
  minDurationMs?: number
  /** Smooth fade-out transition duration in milliseconds (default: 800ms). */
  fadeOutMs?: number
  /** Path to the school logo image (default: /images/logo.jpg). */
  logoSrc?: string
  /** School display name shown below the logo. */
  schoolName?: string
  /** Customizable orbiting rings of school emojis. */
  rings?: readonly OrbitRingConfig[]
}

interface ParticleConfig {
  id: number
  top: string
  left: string
  sizePx: number
  durationSec: number
  delaySec: number
}

interface CustomCssVars extends CSSProperties {
  '--angle'?: string
  '--p-duration'?: string
  '--p-delay'?: string
  '--vss-loader-duration'?: string
  '--vss-fade-duration'?: string
}

export const DEFAULT_ORBIT_RINGS: readonly OrbitRingConfig[] = [
  { id: 'inner', emojis: ['🖊️', '📚', '✏️'] },
  { id: 'middle', emojis: ['📖', '🖋️', '📕', '✏️'] },
  { id: 'outer', emojis: ['📘', '🖊️', '📚', '🖋️'] }
]

const BACKGROUND_PARTICLES: readonly ParticleConfig[] = [
  { id: 1, top: '12%', left: '14%', sizePx: 4, durationSec: 5.5, delaySec: 0 },
  { id: 2, top: '20%', left: '82%', sizePx: 5, durationSec: 6.8, delaySec: 0.8 },
  { id: 3, top: '32%', left: '8%', sizePx: 3, durationSec: 6.2, delaySec: 1.4 },
  { id: 4, top: '15%', left: '48%', sizePx: 3, durationSec: 7.4, delaySec: 0.4 },
  { id: 5, top: '72%', left: '12%', sizePx: 4, durationSec: 5.8, delaySec: 1.1 },
  { id: 6, top: '78%', left: '88%', sizePx: 5, durationSec: 7.1, delaySec: 0.3 },
  { id: 7, top: '60%', left: '92%', sizePx: 3, durationSec: 6.4, delaySec: 1.8 },
  { id: 8, top: '86%', left: '28%', sizePx: 4, durationSec: 6.9, delaySec: 0.6 },
  { id: 9, top: '88%', left: '68%', sizePx: 3, durationSec: 5.9, delaySec: 1.5 },
  { id: 10, top: '42%', left: '90%', sizePx: 4, durationSec: 7.6, delaySec: 0.9 },
  { id: 11, top: '26%', left: '24%', sizePx: 3, durationSec: 6.1, delaySec: 1.2 },
  { id: 12, top: '52%', left: '6%', sizePx: 4, durationSec: 7.2, delaySec: 0.2 }
]

export default function Loader({
  minDurationMs = 6500,
  fadeOutMs = 800,
  logoSrc = '/images/logo.jpg',
  schoolName = 'VICTORY SECONDARY SCHOOL KASSANDA',
  rings = DEFAULT_ORBIT_RINGS
}: LoaderProps) {
  const [fading, setFading] = useState<boolean>(false)
  const [mounted, setMounted] = useState<boolean>(true)

  useEffect(() => {
    const htmlEl: HTMLElement = document.documentElement
    const bodyEl: HTMLElement = document.body
    const prevHtmlOverflow: string = htmlEl.style.overflow
    const prevBodyOverflow: string = bodyEl.style.overflow

    htmlEl.style.overflow = 'hidden'
    bodyEl.style.overflow = 'hidden'

    let minTimeElapsed = false
    let pageLoaded: boolean = document.readyState === 'complete'
    let startedFade = false
    let removeTimerId: number | null = null

    const restoreScroll = (): void => {
      htmlEl.style.overflow = prevHtmlOverflow
      bodyEl.style.overflow = prevBodyOverflow
    }

    const triggerDismissIfReady = (): void => {
      if (startedFade || !minTimeElapsed || !pageLoaded) return
      startedFade = true
      setFading(true)
      restoreScroll()
      removeTimerId = window.setTimeout(() => {
        setMounted(false)
      }, fadeOutMs)
    }

    const handleWindowLoad = (): void => {
      pageLoaded = true
      triggerDismissIfReady()
    }

    if (!pageLoaded) {
      window.addEventListener('load', handleWindowLoad, { once: true })
    }

    const minTimerId: number = window.setTimeout(() => {
      minTimeElapsed = true
      triggerDismissIfReady()
    }, minDurationMs)

    return () => {
      window.clearTimeout(minTimerId)
      if (removeTimerId !== null) {
        window.clearTimeout(removeTimerId)
      }
      window.removeEventListener('load', handleWindowLoad)
      restoreScroll()
    }
  }, [minDurationMs, fadeOutMs])

  if (!mounted) {
    return null
  }

  const rootStyle: CustomCssVars = {
    '--vss-loader-duration': `${minDurationMs}ms`,
    '--vss-fade-duration': `${fadeOutMs}ms`
  }

  return (
    <div
      className={`vss-loader${fading ? ' vss-loader--fading' : ''}`}
      style={rootStyle}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${schoolName}`}
    >
      {/* Subtle floating stars / particles */}
      <div className="vss-loader__particles" aria-hidden="true">
        {BACKGROUND_PARTICLES.map((p: ParticleConfig) => {
          const particleStyle: CustomCssVars = {
            top: p.top,
            left: p.left,
            width: `${p.sizePx}px`,
            height: `${p.sizePx}px`,
            '--p-duration': `${p.durationSec}s`,
            '--p-delay': `${p.delaySec}s`
          }
          return <span key={p.id} className="vss-loader__particle" style={particleStyle} />
        })}
      </div>

      {/* Orbiting pens & books around clockwise-spinning logo */}
      <div className="vss-loader__stage">
        {rings.map((ring: OrbitRingConfig, ringIndex: number) => {
          const ringClass = `vss-loader__ring--${ring.id}`
          const offsetDeg = ringIndex * 30
          return (
            <div key={ring.id} className={`vss-loader__ring ${ringClass}`} aria-hidden="true">
              <span className="vss-loader__track" />
              {ring.emojis.map((emoji: string, idx: number) => {
                const angleDeg = offsetDeg + (360 / ring.emojis.length) * idx
                const orbiterStyle: CustomCssVars = {
                  '--angle': `${angleDeg}deg`
                }
                return (
                  <span key={`${ring.id}-${idx}`} className="vss-loader__orbiter" style={orbiterStyle}>
                    <span className="vss-loader__emoji">{emoji}</span>
                  </span>
                )
              })}
            </div>
          )
        })}

        <div className="vss-loader__logo-wrap">
          <img
            src={logoSrc}
            alt={`${schoolName} crest`}
            className="vss-loader__logo-img"
            width={140}
            height={140}
          />
        </div>
      </div>

      {/* Stationary school name, animated loading dots, and 6.5s progress bar */}
      <div className="vss-loader__brand">
        <h1 className="vss-loader__title">{schoolName}</h1>
        <p className="vss-loader__status">
          <span>Loading</span>
          <span className="vss-loader__dot" aria-hidden="true">.</span>
          <span className="vss-loader__dot" aria-hidden="true">.</span>
          <span className="vss-loader__dot" aria-hidden="true">.</span>
        </p>
        <div className="vss-loader__progress-track" aria-hidden="true">
          <div className="vss-loader__progress-fill" />
        </div>
      </div>
    </div>
  )
}
