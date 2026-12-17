const referenceImages = {
  home: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-NSymnAdaLSsNAw6nBmJ2f6rqcFUoIS.png',
  about: '/reference/about.webp',
  promise: '/reference/promise.webp',
  services: '/reference/services.webp',
  'service-1': '/reference/service-1.webp',
  'service-2': '/reference/service-2.webp',
  'service-3': '/reference/service-3.webp',
  'service-4': '/reference/service-4.webp',
  'service-5': '/reference/service-5.webp',
  'service-6': '/reference/service-6.webp',
  portfolio: '/reference/portfolio.webp',
  'portfolio-1': '/reference/portfolio-1.webp',
  'portfolio-2': '/reference/portfolio-2.webp',
  'portfolio-3': '/reference/portfolio-3.webp',
  'portfolio-4': '/reference/portfolio-4.webp',
  'portfolio-5': '/reference/portfolio-5.webp',
  contact: '/reference/contact.webp',
} as const

export type ReferenceCrop = keyof typeof referenceImages

export function ReferencePhoto({
  crop,
  alt,
  className = '',
}: {
  crop: ReferenceCrop
  alt: string
  className?: string
}) {
  return (
    <img
      src={referenceImages[crop]}
      alt={alt}
      className={`reference-photo ${className}`}
      decoding="async"
      loading={crop === 'home' ? 'eager' : 'lazy'}
      fetchPriority={crop === 'home' ? 'high' : 'auto'}
    />
  )
}
