'use client'

import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'

export interface ShowcaseVideoItem {
  id: string
  title: string
  category: string
  categoryLabel: string
  duration: string
  src: string
  poster: string
  width: number
  height: number
  description: string
  details: string[]
  ariaLabel: string
}

export interface ShowcaseCategoryOption {
  id: string
  label: string
}

interface VideoReelShowcaseProps {
  videos: ShowcaseVideoItem[]
  categories: ReadonlyArray<ShowcaseCategoryOption>
  heading: string
  eyebrow?: string
  subtitle?: string
  gridVariant?: 'featured-3' | 'grid-4'
  sectionId?: string
  sectionClassName?: string
  ctaLabel?: string
  ctaHref?: string
}

export function VideoReelShowcase({
  videos,
  categories,
  heading,
  eyebrow,
  subtitle,
  gridVariant = 'featured-3',
  sectionId = 'gallery',
  sectionClassName = '',
  ctaLabel = 'Request Similar Design',
  ctaHref = '/contact',
}: VideoReelShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [pausedIds, setPausedIds] = useState<Set<string>>(() => new Set())
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})
  const theaterVideoRef = useRef<HTMLVideoElement | null>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const headingId = useId()
  const theaterTitleId = useId()
  const theaterDescId = useId()

  const filteredVideos = useMemo(() => {
    if (selectedCategory === 'all') return videos
    return videos.filter((video) => video.category === selectedCategory)
  }, [selectedCategory, videos])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: videos.length }
    for (const category of categories) {
      if (category.id !== 'all') {
        counts[category.id] = 0
      }
    }
    for (const video of videos) {
      counts[video.category] = (counts[video.category] || 0) + 1
    }
    return counts
  }, [categories, videos])

  const activeIndex = useMemo(() => {
    if (!activeVideoId) return -1
    return filteredVideos.findIndex((video) => video.id === activeVideoId)
  }, [activeVideoId, filteredVideos])

  const activeVideo = activeIndex >= 0 ? filteredVideos[activeIndex] : null

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setPrefersReducedMotion(mediaQuery.matches)
    syncMotion()
    mediaQuery.addEventListener('change', syncMotion)
    return () => mediaQuery.removeEventListener('change', syncMotion)
  }, [])

  // Ensure every visible card video autoplays unless paused by the user or reduced motion
  useEffect(() => {
    for (const video of filteredVideos) {
      const el = videoRefs.current[video.id]
      if (!el) continue

      el.muted = true
      el.defaultMuted = true
      el.playsInline = true
      el.loop = true

      const shouldPlay =
        activeVideoId === null && !prefersReducedMotion && !pausedIds.has(video.id)

      if (shouldPlay) {
        el.play().catch(() => {})
      } else {
        el.pause()
      }
    }
  }, [activeVideoId, filteredVideos, pausedIds, prefersReducedMotion])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activeVideo && !dialog.open) {
      dialog.showModal()
    } else if (!activeVideo && dialog.open) {
      dialog.close()
    }
  }, [activeVideo])

  // Fallback light-dismiss for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutsideDialogBox = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutsideDialogBox(event)
    }
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutsideDialogBox(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown)
      dialog.removeEventListener('pointerup', handlePointerUp)
    }
  }, [])

  const toggleInlinePlay = useCallback((id: string) => {
    setPausedIds((current) => {
      const next = new Set(current)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const openTheater = useCallback((id: string) => {
    setActiveVideoId(id)
  }, [])

  const closeTheater = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    } else {
      setActiveVideoId(null)
    }
  }, [])

  const stepTheater = useCallback(
    (direction: -1 | 1) => {
      if (filteredVideos.length === 0 || activeIndex < 0) return
      const nextIndex = (activeIndex + direction + filteredVideos.length) % filteredVideos.length
      setActiveVideoId(filteredVideos[nextIndex].id)
    },
    [activeIndex, filteredVideos],
  )

  const handleDialogClose = useCallback(() => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = ''
    }
    if (theaterVideoRef.current) {
      theaterVideoRef.current.pause()
    }
    setActiveVideoId(null)
  }, [])

  return (
    <section
      className={`portfolio-showcase ${sectionClassName}`.trim()}
      id={sectionId}
      aria-labelledby={headingId}
    >
      <div className="showcase-toolbar">
        <div className="showcase-heading-group">
          {eyebrow && (
            <div className="eyebrow">
              <span />
              {eyebrow}
              <span />
            </div>
          )}
          <h2 id={headingId}>{heading}</h2>
          {subtitle ? (
            <p className="showcase-subtitle">{subtitle}</p>
          ) : (
            <p className="showcase-count" aria-live="polite">
              Showing {filteredVideos.length}{' '}
              {filteredVideos.length === 1 ? 'creation' : 'creations'}
            </p>
          )}
        </div>
        <div className="showcase-filters" role="group" aria-label={`Filter ${heading}`}>
          {categories.map((category) => {
            const isActive = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                className={`filter-pill ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span>{category.label}</span>
                <span className="filter-pill-count">{categoryCounts[category.id] ?? 0}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div
        className={`portfolio-reel-grid ${
          gridVariant === 'grid-4' ? 'reel-grid-4' : ''
        }`.trim()}
      >
        {filteredVideos.map((video, index) => {
          const isPlaying = !prefersReducedMotion && !pausedIds.has(video.id)
          const isFeatured =
            gridVariant === 'featured-3' &&
            index === 0 &&
            (filteredVideos.length === 1 || filteredVideos.length % 3 === 1)
          const descId = `reel-desc-${sectionId}-${video.id}`

          return (
            <article
              key={video.id}
              className={`reel-card ${isPlaying ? 'is-playing' : ''} ${
                isFeatured ? 'is-featured' : ''
              }`.trim()}
            >
              <div className="reel-media">
                <video
                  ref={(node) => {
                    videoRefs.current[video.id] = node
                  }}
                  src={video.src}
                  poster={video.poster}
                  width={video.width}
                  height={video.height}
                  autoPlay={!prefersReducedMotion}
                  muted
                  loop
                  playsInline
                  preload={index < 3 ? 'auto' : 'metadata'}
                  aria-label={video.ariaLabel}
                  aria-describedby={descId}
                  onCanPlay={(event) => {
                    const el = event.currentTarget
                    if (
                      activeVideoId === null &&
                      !prefersReducedMotion &&
                      !pausedIds.has(video.id) &&
                      el.paused
                    ) {
                      el.muted = true
                      el.play().catch(() => {})
                    }
                  }}
                  onClick={() => toggleInlinePlay(video.id)}
                />

                <div className="reel-badges" aria-hidden="true">
                  <span className="reel-category-pill">{video.categoryLabel}</span>
                  <span className="reel-duration-pill">
                    <Film size={12} aria-hidden="true" />
                    {video.duration}
                  </span>
                </div>

                <div className="reel-controls">
                  <button
                    type="button"
                    className="reel-play-btn"
                    aria-pressed={isPlaying}
                    aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
                    onClick={() => toggleInlinePlay(video.id)}
                  >
                    {isPlaying ? (
                      <Pause size={16} aria-hidden="true" />
                    ) : (
                      <Play size={16} aria-hidden="true" />
                    )}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>

                  <button
                    type="button"
                    className="reel-expand-btn"
                    aria-label={`Open ${video.title} in full theater view`}
                    onClick={() => openTheater(video.id)}
                  >
                    <Maximize2 size={15} aria-hidden="true" />
                    <span>Watch Full</span>
                  </button>
                </div>
              </div>

              <div className="reel-body">
                {isFeatured && <span className="reel-featured-tag">Featured Studio Reel</span>}
                <h3>{video.title}</h3>
                <p id={descId}>{video.description}</p>
                {isFeatured && (
                  <ul className="reel-featured-details" aria-label="Craftsmanship highlights">
                    {video.details.map((detail) => (
                      <li key={detail}>
                        <Sparkles size={13} aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <footer className="reel-footer">
                <button
                  type="button"
                  className="reel-theater-link"
                  onClick={() => openTheater(video.id)}
                >
                  <span>Inspect Craft Reel</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </footer>
            </article>
          )
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="reel-theater-dialog"
        aria-labelledby={theaterTitleId}
        aria-describedby={theaterDescId}
        onClose={handleDialogClose}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {activeVideo && (
          <div className="theater-shell">
            <div className="theater-video-stage">
              <video
                ref={theaterVideoRef}
                key={activeVideo.id}
                src={activeVideo.src}
                poster={activeVideo.poster}
                width={activeVideo.width}
                height={activeVideo.height}
                controls
                muted
                playsInline
                loop
                autoPlay={!prefersReducedMotion}
                preload="auto"
                aria-label={activeVideo.ariaLabel}
              />
            </div>

            <div className="theater-details">
              <div className="theater-top-bar">
                <span className="reel-category-pill">{activeVideo.categoryLabel}</span>
                <button
                  type="button"
                  className="theater-close-btn"
                  onClick={closeTheater}
                  aria-label="Close video theater"
                  autoFocus
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <h1 id={theaterTitleId}>{activeVideo.title}</h1>
              <p id={theaterDescId} className="theater-description">
                {activeVideo.description}
              </p>

              <ul className="theater-highlights" aria-label="Craftsmanship details">
                {activeVideo.details.map((detail) => (
                  <li key={detail}>
                    <Sparkles size={14} aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="theater-actions">
                <Link href={ctaHref} className="button button-dark" onClick={closeTheater}>
                  {ctaLabel} <ArrowRight size={15} aria-hidden="true" />
                </Link>

                {filteredVideos.length > 1 && (
                  <div className="theater-nav" role="group" aria-label="Switch studio reel">
                    <button
                      type="button"
                      className="theater-nav-btn"
                      onClick={() => stepTheater(-1)}
                      aria-label="Previous reel"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <span className="theater-step-label">
                      {activeIndex + 1} / {filteredVideos.length}
                    </span>
                    <button
                      type="button"
                      className="theater-nav-btn"
                      onClick={() => stepTheater(1)}
                      aria-label="Next reel"
                    >
                      <span>Next</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
