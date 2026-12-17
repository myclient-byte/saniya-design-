import Link from 'next/link'
import { ArrowRight, Heart, Scissors, Sparkles } from 'lucide-react'
import { Eyebrow, Footer, Shell } from '@/components/boutique-site'
import { ReferencePhoto } from '@/components/reference-photo'

export default function AboutPage() {
  return <Shell><main className="about-page">
    <section className="about-main">
      <div className="about-copy">
        <Eyebrow>ABOUT US</Eyebrow>
        <h1>A Blend of Tradition &amp; Modern Elegance</h1>
        <p>At Saniya&apos;s Design, we bring together traditional craftsmanship and modern fashion to create timeless designs. From custom tailoring to intricate embroidery, every piece is crafted with care.</p>
        <Link href="/contact" className="button button-pink">Know More <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
      <div className="about-video-wrap">
        <video
          src="/reference/about-embroidery.mp4"
          poster="/reference/about.webp"
          width={491}
          height={717}
          controls
          playsInline
          autoPlay
          muted
          loop
          preload="metadata"
          aria-label="Machinery embroidery showcase at Saniya's Design"
        />
      </div>
    </section>
    <section className="feature-strip"><div><Scissors aria-hidden="true" /><span>Years of<br />Experience</span></div><div><Heart aria-hidden="true" /><span>Happy<br />Clients</span></div><div><Sparkles aria-hidden="true" /><span>Designs Crafted<br />with Care</span></div></section>
    <section className="love-panel"><ReferencePhoto crop="promise" alt="Floral embroidery on lavender fabric from the supplied about-page reference" /><div className="promise-copy"><span>OUR PROMISE</span><h2>Designed with Care,<br />Stitched with Love.</h2><Link href="/portfolio" aria-label="Explore our portfolio"><ArrowRight aria-hidden="true" /></Link></div></section>
  </main><Footer /></Shell>
}
