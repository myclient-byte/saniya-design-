'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, Heart, Maximize2, X } from 'lucide-react'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Eyebrow } from '@/components/boutique-site'
import type { CustomerPortrait } from '@/lib/customer-satisfaction'

interface CustomerSatisfactionProps {
  portraits: CustomerPortrait[]
}

export function CustomerSatisfaction({ portraits }: CustomerSatisfactionProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const headingId = useId()
  const dialogTitleId = useId()
  const dialogDescId = useId()

  const activeIndex = useMemo(() => {
    if (!activeId) return -1
    return portraits.findIndex((item) => item.id === activeId)
  }, [activeId, portraits])

  const activePortrait = activeIndex >= 0 ? portraits[activeIndex] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activePortrait && !dialog.open) {
      dialog.showModal()
    } else if (!activePortrait && dialog.open) {
      dialog.close()
    }
  }, [activePortrait])

  // Fallback light-dismiss for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event)
    }
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    } else {
      setActiveId(null)
    }
  }, [])

  const stepLightbox = useCallback(
    (direction: -1 | 1) => {
      if (activeIndex < 0 || portraits.length === 0) return
      const nextIndex = (activeIndex + direction + portraits.length) % portraits.length
      setActiveId(portraits[nextIndex].id)
    },
    [activeIndex, portraits],
  )

  const handleDialogClose = useCallback(() => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = ''
    }
    setActiveId(null)
  }, [])

  return (
    <section className="satisfaction-section" id="customer-satisfaction" aria-labelledby={headingId}>
      <div className="satisfaction-header">
        <div className="satisfaction-title-group">
          <Eyebrow>HAPPY CLIENTS</Eyebrow>
          <h2 id={headingId}>Customer Satisfaction</h2>
          <p>
            Real smiles from Coimbatore and beyond — brides, families, and everyday elegance
            tailored at Saniya&apos;s Design.
          </p>
        </div>
        <div className="satisfaction-badge">
          <Heart size={16} aria-hidden="true" />
          <span>8 Loved Client Looks</span>
        </div>
      </div>

      <div className="satisfaction-diagonal-grid">
        {portraits.map((portrait, index) => (
          <article
            key={portrait.id}
            className={`satisfaction-card ${index % 2 === 0 ? 'tilt-left' : 'tilt-right'}`}
          >
            <button
              type="button"
              className="satisfaction-card-trigger"
              aria-label={`View ${portrait.title} customer photo larger`}
              onClick={() => setActiveId(portrait.id)}
            >
              <div className="satisfaction-photo-wrap">
                <img
                  src={portrait.src}
                  alt={portrait.alt}
                  width={portrait.width}
                  height={portrait.height}
                  loading="lazy"
                  decoding="async"
                  style={
                    portrait.objectPosition
                      ? { objectPosition: portrait.objectPosition }
                      : undefined
                  }
                />
                <span className="satisfaction-tag">{portrait.tag}</span>
                <span className="satisfaction-zoom" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </div>
              <div className="satisfaction-caption">
                <h3>{portrait.title}</h3>
                <p>{portrait.caption}</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      <div className="satisfaction-footer-cta">
        <Link href="/portfolio" className="button button-pink">
          Explore Studio Reels <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link href="/contact" className="button button-dark">
          Book Your Custom Outfit <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <dialog
        ref={dialogRef}
        className="satisfaction-dialog"
        aria-labelledby={dialogTitleId}
        aria-describedby={dialogDescId}
        onClose={handleDialogClose}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {activePortrait && (
          <div className="satisfaction-dialog-shell">
            <div className="satisfaction-dialog-media">
              <img
                src={activePortrait.src}
                alt={activePortrait.alt}
                width={activePortrait.width}
                height={activePortrait.height}
                decoding="async"
              />
            </div>

            <div className="satisfaction-dialog-details">
              <div className="theater-top-bar">
                <span className="reel-category-pill">{activePortrait.tag}</span>
                <button
                  type="button"
                  className="theater-close-btn"
                  onClick={closeLightbox}
                  aria-label="Close customer photo"
                  autoFocus
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <h1 id={dialogTitleId}>{activePortrait.title}</h1>
              <p id={dialogDescId} className="theater-description">
                {activePortrait.caption}
              </p>

              <div className="theater-actions">
                <Link href="/contact" className="button button-dark" onClick={closeLightbox}>
                  Order Similar Design <ArrowRight size={15} aria-hidden="true" />
                </Link>

                <div className="theater-nav" role="group" aria-label="Browse customer photos">
                  <button
                    type="button"
                    className="theater-nav-btn"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous customer photo"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <span className="theater-step-label">
                    {activeIndex + 1} / {portraits.length}
                  </span>
                  <button
                    type="button"
                    className="theater-nav-btn"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next customer photo"
                  >
                    <span>Next</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
