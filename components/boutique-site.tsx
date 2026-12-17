'use client'

import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Scissors,
  Sparkles,
  X,
} from 'lucide-react'
import { useState } from 'react'

const WHATSAPP_NUMBER = '918838610860'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
const WHATSAPP_APPOINTMENT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Saniya's Design, I would like to book an appointment.",
)}`
const INSTAGRAM_URL = 'https://www.instagram.com/saniya__fashion__designer/?hl=en'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Saniya Designs home">
        <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-17%20at%2011.24.37%20AM-iTBAjNrRMYtcpDeqSpewQFYAsFLvKC.jpeg" alt="" />
        <span className="brand-caption">Saniya<br />Designs</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
      </nav>
      <a
        href={WHATSAPP_APPOINTMENT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="button button-dark header-cta"
        aria-label="Book Appointment on WhatsApp (opens in a new tab)"
      >
        Book Appointment <ArrowRight size={15} aria-hidden="true" />
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <a
            href={WHATSAPP_APPOINTMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Book Appointment (WhatsApp)
          </a>
        </nav>
      )}
    </header>
  )
}

const workingHours = [
  { day: 'Monday', hours: '11 AM–2 PM · 3:30–8 PM' },
  { day: 'Tuesday', hours: '11 AM–2 PM · 3:30–8 PM' },
  { day: 'Wednesday', hours: '11 AM–2 PM · 3:30–8 PM' },
  { day: 'Thursday', hours: '11 AM–2 PM · 3:30–8 PM' },
  { day: 'Friday', hours: '11 AM–2 PM · 3:30–8 PM' },
  { day: 'Saturday', hours: '11 AM–2 PM · 3:30–8 PM' },
  { day: 'Sunday', hours: 'Closed' },
] as const

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link href="/" className="footer-brand-lockup" aria-label="Saniya's Design home">
              <span className="footer-logo-badge">
                <img src="/icon.png" alt="" width={48} height={48} />
              </span>
              <span className="footer-brand-text">
                <strong>
                  SANIYA&apos;S
                  <br />
                  DESIGNS
                </strong>
                <small>SN PALAYAM, COIMBATORE</small>
              </span>
            </Link>
            <p className="footer-tagline">Fashion · Elegance · You</p>
            <nav className="footer-nav" aria-label="Footer navigation">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-contact-col">
            <h2 className="footer-col-heading">Visit &amp; Contact</h2>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>Thilagar Street 2nd, SN Palayam, Coimbatore 07</span>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+918838610860">+91 88386 10860</a>
              </li>
              <li>
                <svg className="footer-ig-glyph" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                  <rect
                    x="3.2"
                    y="3.2"
                    width="17.6"
                    height="17.6"
                    rx="5.2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
                </svg>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  @saniya__fashion__designer · Instagram Reels
                </a>
              </li>
            </ul>

            <div className="footer-action-row">
              <a
                href={WHATSAPP_APPOINTMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-dark footer-wa-btn"
              >
                Book Appointment on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-pink footer-reels-btn"
              >
                <svg className="footer-ig-glyph" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                  <rect
                    x="3.2"
                    y="3.2"
                    width="17.6"
                    height="17.6"
                    rx="5.2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
                </svg>
                Reels
              </a>
            </div>
          </div>

          <div className="footer-hours-col">
            <h2 className="footer-col-heading footer-hours-heading">
              <Clock size={14} aria-hidden="true" />
              <span>Working Hours</span>
            </h2>
            <div className="footer-hours-box">
              {workingHours.map((row) => (
                <div
                  key={row.day}
                  className={`footer-hour-row ${row.hours === 'Closed' ? 'is-closed' : ''}`}
                >
                  <span>{row.day}</span>
                  <strong>{row.hours}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Saniya&apos;s Design · SN Palayam, Coimbatore</p>
          <div className="footer-credit">
            <span>Designed by</span>
            <span className="footer-credit-badge">
              <img src="/designed-by-logo.jpg" alt="Designer studio mark" width={26} height={26} />
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function FloatingSocialButtons() {
  return (
    <div className="floating-social-dock" aria-label="Quick social and chat links">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-social-btn floating-social-instagram"
        aria-label="Visit Saniya's Design on Instagram (opens in a new tab)"
        title="Instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="5.2"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="17.3" cy="6.7" r="1.25" fill="currentColor" />
        </svg>
      </a>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-social-btn floating-social-whatsapp"
        aria-label="Chat with Saniya's Design on WhatsApp at +91 88386 10860 (opens in a new tab)"
        title="WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
          <path
            d="M12 3.25a8.75 8.75 0 0 0-7.61 13.07L3.3 20.7l4.52-1.08A8.75 8.75 0 1 0 12 3.25Z"
            stroke="currentColor"
            strokeWidth="2.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.68 8.72c-.2-.45-.41-.46-.6-.47h-.51c-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.59 1.1 2.77.13.18 1.86 2.98 4.59 4.06 2.27.9 2.73.72 3.22.67.5-.04 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.31-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.6.13-.18.27-.7.88-.85 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.72-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.47.14-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.14-.59-1.46-.83-2Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  )
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <FloatingSocialButtons />
    </>
  )
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span />{children}<span /></div>
}

export function HoursCard() {
  return <aside className="hours-card"><div className="hours-title"><Sparkles size={17} /> Studio Hours</div><div className="hours-row"><span>Monday – Saturday</span><strong>11:00 am – 2:00 pm<br />3:30 pm – 8:00 pm</strong></div><div className="hours-row closed"><span>Sunday</span><strong>Closed</strong></div><small>Lunch break · 2:00 pm – 3:30 pm</small></aside>
}

export function ContactDetails() {
  return <div className="contact-details"><a href="tel:+918838610860"><Phone size={18} /><span>+91 88386 10860</span></a><div><MapPin size={18} /><span>Thilagar Street 2nd,<br />SN Palayam, Coimbatore 07</span></div><a href="mailto:hello@saniyasdesign.in"><Mail size={18} /><span>hello@saniyasdesign.in</span></a></div>
}

export function ServiceMark({ children }: { children: React.ReactNode }) {
  return <span className="service-mark"><Scissors size={21} />{children}</span>
}
