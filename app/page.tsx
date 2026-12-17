import { Gem, Heart, MapPin, Navigation, Phone, Scissors, Sparkles } from 'lucide-react'
import { Eyebrow, Footer, Shell } from '@/components/boutique-site'
import { CustomerSatisfaction } from '@/components/customer-satisfaction'
import { customerPortraits } from '@/lib/customer-satisfaction'

const STUDIO_ADDRESS = 'Thilagar Street 2nd, SN Palayam, Coimbatore 07'
const MAP_PIN_QUERY = encodeURIComponent('Seeranaickenpalayam, Coimbatore, Tamil Nadu 641007')
const MAP_DIRECTIONS_QUERY = encodeURIComponent('Thilagar Street 2nd, Seeranaickenpalayam, Coimbatore, Tamil Nadu 641007')
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_PIN_QUERY}&t=&z=15&ie=UTF8&output=embed`
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_DIRECTIONS_QUERY}`

const services = [
  { title: <>Tailoring<br />&amp; Stitching</>, icon: <Scissors aria-hidden="true" /> },
  { title: <>Embroidery<br />Designs</>, icon: <Sparkles aria-hidden="true" /> },
  { title: <>Aari Work<br />with Machine</>, icon: <Heart aria-hidden="true" /> },
  { title: <>Bridal &amp;<br />Occasion Wear</>, icon: <Gem aria-hidden="true" /> },
]

export default function HomePage() {
  return <Shell><main>
    <section className="home-banner">
      <h1 className="visually-hidden">Saniya&apos;s Design — Where timeless craft meets effortless elegance</h1>
      <picture>
        <source srcSet="/reference/home-banner.webp" type="image/webp" />
        <img
          src="/reference/home-banner.jpg"
          alt="Saniya's Design banner: Where timeless craft meets effortless elegance"
          width={2560}
          height={848}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
    </section>
    <section className="service-strip" id="craft" aria-label="Our specialties">{services.map((service, i) => <div className="service-item" key={i}><span className="service-icon">{service.icon}</span><span>{service.title}</span></div>)}</section>
    <section className="visit-section" id="visit-us">
      <div className="visit-header">
        <Eyebrow>STUDIO LOCATION</Eyebrow>
        <h2>Visit Us</h2>
      </div>
      <div className="visit-grid">
        <div className="visit-map-frame">
          <iframe
            title={`Location direction map for Saniya's Design at ${STUDIO_ADDRESS}`}
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="visit-info-card">
          <div className="visit-address-block">
            <span className="visit-label">
              <MapPin size={17} aria-hidden="true" />
              Address
            </span>
            <address className="visit-address">
              Thilagar Street 2nd,<br />
              SN Palayam, Coimbatore 07
            </address>
          </div>
          <div className="visit-meta">
            <p>Monday – Saturday · 11:00 am – 2:00 pm &amp; 3:30 pm – 8:00 pm</p>
            <a href="tel:+918838610860" className="visit-phone">
              <Phone size={15} aria-hidden="true" />
              <span>+91 88386 10860</span>
            </a>
          </div>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-dark visit-directions-btn"
          >
            Get Directions <Navigation size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
    <CustomerSatisfaction portraits={customerPortraits} />
  </main><Footer /></Shell>
}
