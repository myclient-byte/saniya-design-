export type ServiceShowcaseCategory = 'clients' | 'outfits' | 'saree'

export interface ServiceShowcaseVideo {
  id: string
  title: string
  category: ServiceShowcaseCategory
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

export const serviceShowcaseCategories: ReadonlyArray<{
  id: 'all' | ServiceShowcaseCategory
  label: string
}> = [
  { id: 'all', label: 'All Moments' },
  { id: 'clients', label: 'Customer Love' },
  { id: 'outfits', label: 'Bridal & Outfits' },
  { id: 'saree', label: 'Saree Pre-Pleating' },
]

export const serviceShowcaseVideos: ServiceShowcaseVideo[] = [
  {
    id: 'client-sky-blue-half-saree',
    title: 'Client Look: Sky-Blue Half-Saree',
    category: 'clients',
    categoryLabel: 'Happy Client',
    duration: '0:08',
    src: '/services-showcase/client-sky-blue-half-saree.mp4',
    poster: '/services-showcase/client-sky-blue-half-saree.jpg',
    width: 510,
    height: 794,
    description:
      'A delighted client wearing our custom-tailored sky-blue brocade half-saree with silver zari border and navy scalloped dupatta.',
    details: [
      'Custom-fitted pleated skirt & blouse',
      'Scalloped silver zari dupatta border',
      'Styled for effortless festive movement',
    ],
    ariaLabel:
      'Customer video showcasing a sky-blue brocade half-saree lehenga with silver zari border and navy dupatta',
  },
  {
    id: 'client-drape-review',
    title: 'Client Love: Saree Drape Review',
    category: 'clients',
    categoryLabel: 'Client Review',
    duration: '0:10',
    src: '/services-showcase/client-drape-review.mp4',
    poster: '/services-showcase/client-drape-review.jpg',
    width: 510,
    height: 794,
    description:
      'Heartfelt customer feedback praising how neatly her saree drape held its elegance from start to finish.',
    details: [
      'Verified client review from Mangayarkkarasi',
      'All-day box-pleat stability',
      'Zero-pin-hassle event ready finishing',
    ],
    ariaLabel:
      'Customer review screenshot reel thanking Saniya Design for an elegant saree draping that stayed crisp till the very end',
  },
  {
    id: 'aari-beaded-bridal-blouse',
    title: 'Aari & Gold-Beaded Bridal Blouses',
    category: 'outfits',
    categoryLabel: 'Aari Bridal Work',
    duration: '0:08',
    src: '/services-showcase/aari-beaded-bridal-blouse.mp4',
    poster: '/services-showcase/aari-beaded-bridal-blouse.jpg',
    width: 510,
    height: 794,
    description:
      'Royal blue and deep magenta bridal blouses featuring intricate gold-beaded Aari back cutouts, hanging drops, and zari sleeves.',
    details: [
      'Hand-worked Aari lotus & bead borders',
      'Scalloped keyhole back with droplet hangings',
      'Custom bridal sleeve matching',
    ],
    ariaLabel:
      'Studio video highlighting royal blue and magenta bridal blouses with gold Aari embroidery, beaded back cutouts, and zari sleeve borders',
  },
  {
    id: 'magenta-star-lehenga',
    title: 'Magenta Star-Motif Lehenga Set',
    category: 'outfits',
    categoryLabel: 'Bridal & Festive',
    duration: '0:13',
    src: '/services-showcase/magenta-star-lehenga.mp4',
    poster: '/services-showcase/magenta-star-lehenga.jpg',
    width: 510,
    height: 794,
    description:
      'Rich magenta silk lehenga skirt and matching blouse adorned with silver hand-embroidered star motifs, worn with a classic cream dupatta.',
    details: [
      'All-over silver geometric embroidery',
      'Knife-pleated lehenga waistband & flare',
      'Tailored bridal & festive styling',
    ],
    ariaLabel:
      'Client and studio video displaying a magenta pleated lehenga skirt and matching blouse embroidered with silver star motifs',
  },
  {
    id: 'emerald-floral-kurti-set',
    title: 'Emerald Floral Kurti & Skirt Set',
    category: 'outfits',
    categoryLabel: 'Custom Outfit',
    duration: '0:09',
    src: '/services-showcase/emerald-floral-kurti-set.mp4',
    poster: '/services-showcase/emerald-floral-kurti-set.jpg',
    width: 510,
    height: 794,
    description:
      'Forest-green embroidered kurti with sweetheart neckline paired with a sheer organza skirt and sequined ruffle dupatta.',
    details: [
      'Sculpted sweetheart neckline cut',
      'Sheer organza flared skirt drape',
      'Matching sequined ruffle dupatta',
    ],
    ariaLabel:
      'Studio video showcasing a forest-green floral embroidered kurti, flowing organza skirt, and sequined ruffle dupatta',
  },
  {
    id: 'burgundy-sequin-blouse',
    title: 'Burgundy Sequin Diamond Blouse',
    category: 'outfits',
    categoryLabel: 'Custom Blouse',
    duration: '0:08',
    src: '/services-showcase/burgundy-sequin-blouse.mp4',
    poster: '/services-showcase/burgundy-sequin-blouse.jpg',
    width: 510,
    height: 794,
    description:
      'Burgundy velvet-sheen boat-neck blouse with diamond sequin lattice work, tailored with clean princess-line darts.',
    details: [
      'Precision princess-seam contouring',
      'Clean boat-neckline finish',
      'Balanced sleeve & bodice alignment',
    ],
    ariaLabel:
      'Studio video displaying a burgundy diamond-sequin boat-neck blouse fitted on a studio dress form',
  },
  {
    id: 'dual-silk-saree-pleating',
    title: 'Dual Silk Saree Pre-Pleating',
    category: 'saree',
    categoryLabel: 'Saree Pre-Pleating',
    duration: '0:09',
    src: '/services-showcase/dual-silk-saree-pleating.mp4',
    poster: '/services-showcase/dual-silk-saree-pleating.jpg',
    width: 512,
    height: 864,
    description:
      'Lime-green floral brocade and ivory-magenta silk sarees pressed and pre-pleated for effortless 2-minute draping.',
    details: [
      'Crisp shoulder & waist box-pleats',
      'Gentle steam press for pure silk zari',
      'Ready-to-wear folded presentation',
    ],
    ariaLabel:
      'Studio video displaying two freshly pre-pleated silk sarees in lime-green purple and ivory-magenta zari',
  },
  {
    id: 'mustard-gold-saree-drape',
    title: 'Mustard Gold Tissue Saree Drape',
    category: 'saree',
    categoryLabel: 'Saree Styling',
    duration: '0:06',
    src: '/services-showcase/mustard-gold-saree-drape.mp4',
    poster: '/services-showcase/mustard-gold-saree-drape.jpg',
    width: 512,
    height: 864,
    description:
      'Lustrous mustard-gold tissue silk saree neatly box-pleated with its copper-zari pallu aligned for festive occasions.',
    details: [
      'Sharp featherlight tissue pleats',
      'Protected metallic copper-gold border',
      'Travel-ready studio folding',
    ],
    ariaLabel:
      'Studio video showing a mustard-gold tissue silk saree with copper zari border neatly pleated and folded',
  },
]
