import { Eyebrow, Shell, ContactDetails, HoursCard, Footer } from '@/components/boutique-site'
import { ContactForm } from '@/components/contact-form'
import { ReferencePhoto } from '@/components/reference-photo'

export default function ContactPage() {
  return <Shell><main className="contact-page"><section className="contact-layout"><div className="contact-photo"><ReferencePhoto crop="contact" alt="The Saniya's Design boutique interior shown in the supplied contact-page reference" /></div><div className="contact-content"><Eyebrow>GET IN TOUCH</Eyebrow><h1>Let&apos;s Create Something Beautiful Together</h1><ContactDetails /><HoursCard /></div><div className="contact-form-column"><ContactForm /></div></section></main><Footer /></Shell>
}
