import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Gem, Scissors, Sparkles } from 'lucide-react'
import { Eyebrow, Footer, Shell } from '@/components/boutique-site'
import { PortfolioVideoShowcase } from '@/components/portfolio-video-showcase'
import { portfolioVideos } from '@/lib/portfolio-videos'

export const metadata: Metadata = {
  title: "Portfolio | Saniya's Design",
  description:
    "Watch studio video reels of custom tailoring, multi-needle machine embroidery, bridal blouses, and saree finishing at Saniya's Design in Coimbatore.",
}

export default function PortfolioPage() {
  return (
    <Shell>
      <main className="portfolio-page">
        <section className="portfolio-title-band" aria-labelledby="portfolio-heading">
          <div className="portfolio-title-copy">
            <Eyebrow>OUR PORTFOLIO</Eyebrow>
            <h1 id="portfolio-heading">
              Elegance in
              <br />
              Every Creation
            </h1>
            <p>
              Explore real studio reels from our Coimbatore atelier — custom-fitted bridal
              blouses, multi-needle embroidery, beaded sleeves, and crisp saree pre-pleating.
            </p>
          </div>
          <div className="portfolio-title-aside">
            <div className="portfolio-studio-stats" aria-label="Studio reel highlights">
              <div>
                <strong>{String(portfolioVideos.length).padStart(2, '0')}</strong>
                <span>Studio Reels</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Custom Fitted</span>
              </div>
              <div>
                <strong>Atelier</strong>
                <span>SN Palayam</span>
              </div>
            </div>
            <Link href="/contact" className="button button-pink">
              Book Custom Fitting <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <PortfolioVideoShowcase videos={portfolioVideos} />

        <section className="feature-strip portfolio-craft-strip" aria-label="Studio craft pillars">
          <div>
            <Scissors aria-hidden="true" />
            <span>
              Precision Tailoring &amp;
              <br />
              Custom Blouse Fit
            </span>
          </div>
          <div>
            <Sparkles aria-hidden="true" />
            <span>
              Multi-Needle &amp; Hand
              <br />
              Beaded Embroidery
            </span>
          </div>
          <div>
            <Gem aria-hidden="true" />
            <span>
              Bridal Finishing &amp;
              <br />
              Saree Pre-Pleating
            </span>
          </div>
        </section>

        <section className="portfolio-cta-card" aria-label="Commission a design">
          <div>
            <Eyebrow>BESPOKE ORDERS</Eyebrow>
            <h2>Have a design or saree in mind?</h2>
            <p>Bring your fabric or inspiration to our SN Palayam studio for a tailored fitting.</p>
          </div>
          <Link href="/contact" className="button button-dark">
            Let&apos;s talk <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <Footer />
    </Shell>
  )
}
