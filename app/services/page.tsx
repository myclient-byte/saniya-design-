import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, Footer, Shell } from '@/components/boutique-site'
import { ReferencePhoto } from '@/components/reference-photo'
import { VideoReelShowcase } from '@/components/video-reel-showcase'
import {
  serviceShowcaseCategories,
  serviceShowcaseVideos,
} from '@/lib/services-videos'

export const metadata: Metadata = {
  title: "Services | Saniya's Design",
  description:
    "Custom tailoring, embroidery, Aari work, bridal wear, alterations, and beloved client creations at Saniya's Design in Coimbatore.",
}

const cards = [
  ['Fashion Designing', 'Express your style.', 'service-1'],
  ['Custom Tailoring', 'Perfect fit, always.', 'service-2'],
  ['Embroidery Designs', 'Add elegance.', 'service-3'],
  ['Aari Work', 'Intricate artistry.', 'service-4'],
  ['Bridal Wear', 'For your special day.', 'service-5'],
  ['Alterations', 'Fit your style.', 'service-6'],
] as const

export default function ServicesPage() {
  return (
    <Shell>
      <main className="services-page">
        <section className="services-hero">
          <ReferencePhoto
            crop="services"
            alt="Embroidered lavender fabric from the supplied services-page reference"
          />
          <div className="services-hero-copy">
            <Eyebrow>OUR SERVICES</Eyebrow>
            <h1>
              Tailored Services
              <br />
              for Every Occasion
            </h1>
            <p>From everyday wear to grand celebrations.</p>
          </div>
        </section>

        <section className="service-grid">
          {cards.map(([title, desc, crop]) => (
            <article className="service-card" key={title}>
              <ReferencePhoto
                crop={crop}
                className="service-card-photo"
                alt={`${title} design shown in the supplied services reference`}
              />
              <div>
                <h2>{title}</h2>
                <p>{desc}</p>
              </div>
            </article>
          ))}
        </section>

        <Link href="/contact" className="consultation-bar">
          Book a Consultation <ArrowRight size={15} aria-hidden="true" />
        </Link>

        <VideoReelShowcase
          videos={serviceShowcaseVideos}
          categories={serviceShowcaseCategories}
          eyebrow="CLIENT STORIES & STUDIO WORK"
          heading="Our Beloved Work & Customers"
          subtitle="Real outfits worn by our happy clients, bridal Aari work, pre-pleated silk sarees, and heartfelt customer feedback."
          gridVariant="grid-4"
          sectionId="beloved-work"
          sectionClassName="services-beloved-showcase"
          ctaLabel="Book This Service"
          ctaHref="/contact"
        />
      </main>
      <Footer />
    </Shell>
  )
}
