export type PortfolioCategory = 'embroidery' | 'blouses' | 'saree'

export interface PortfolioVideo {
  id: string
  title: string
  category: PortfolioCategory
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

export const portfolioCategories: ReadonlyArray<{ id: 'all' | PortfolioCategory; label: string }> = [
  { id: 'all', label: 'All Creations' },
  { id: 'embroidery', label: 'Embroidery' },
  { id: 'blouses', label: 'Blouses & Bridal' },
  { id: 'saree', label: 'Saree Finishing' },
]

export const portfolioVideos: PortfolioVideo[] = [
  {
    id: 'kolam-silk-blouse-embroidery',
    title: 'Kolam Motif Blouse & Saree Pairing',
    category: 'embroidery',
    categoryLabel: 'Silk Embroidery',
    duration: '0:16',
    src: '/portfolio/kolam-silk-blouse-embroidery.mp4',
    poster: '/portfolio/kolam-silk-blouse-embroidery.jpg',
    width: 508,
    height: 740,
    description:
      'Olive-gold zari silk blouse fabric embroidered with plum kolam lattice motifs and scalloped borders, color-matched to a checked plum silk saree.',
    details: [
      'Traditional kolam geometric stitchwork',
      'Matching scalloped sleeve border',
      'Color-coordinated saree & blouse pairing',
    ],
    ariaLabel:
      'Studio video showcasing olive-gold zari silk blouse fabric with plum kolam embroidery paired beside a checked plum silk saree',
  },
  {
    id: 'multi-needle-embroidery',
    title: 'Multi-Needle Machine Embroidery',
    category: 'embroidery',
    categoryLabel: 'Machine Embroidery',
    duration: '0:16',
    src: '/portfolio/multi-needle-embroidery.mp4',
    poster: '/portfolio/multi-needle-embroidery.jpg',
    width: 518,
    height: 778,
    description:
      'Precision multi-needle machine embroidery stitching pastel and metallic rose-gold motifs directly onto silk.',
    details: ['Multi-thread color layering', 'High-density satin & tatami stitch', 'Custom motif placement'],
    ariaLabel:
      'Studio video showing a multi-needle embroidery machine stitching pastel and metallic rose-gold floral motifs onto fabric',
  },
  {
    id: 'beaded-ruffle-sleeve',
    title: 'Beaded & Sequined Blouse Detailing',
    category: 'blouses',
    categoryLabel: 'Handcrafted Detailing',
    duration: '0:13',
    src: '/portfolio/beaded-ruffle-sleeve.mp4',
    poster: '/portfolio/beaded-ruffle-sleeve.jpg',
    width: 518,
    height: 778,
    description:
      'Handcrafted detailing from sequined bridal bodices with crystal fringe hems to mauve-plum ruffled sleeves draped with pearl and amethyst strands.',
    details: ['Hand-sewn pearl & crystal drapes', 'Sequined bodice & fringe hem', 'Fine pleated sleeve volume'],
    ariaLabel:
      'Studio video highlighting sequined bridal blouse bodices and mauve-plum pleated sleeves adorned with pearl and amethyst bead strands',
  },
  {
    id: 'striped-silk-blouse',
    title: 'Custom Silk Blouse Tailoring',
    category: 'blouses',
    categoryLabel: 'Custom Tailoring',
    duration: '0:14',
    src: '/portfolio/striped-silk-blouse.mp4',
    poster: '/portfolio/striped-silk-blouse.jpg',
    width: 518,
    height: 778,
    description:
      'Bespoke silk blouses featuring scalloped contrast sleeves, sculpted back necklines, princess-cut shaping, and matching dori tie tassels.',
    details: ['Scalloped sleeve & neckline finish', 'Hand-crafted silk dori tassels', 'Structured princess-line fit'],
    ariaLabel:
      'Studio video displaying bespoke silk blouses with scalloped sleeves, tailored back necklines, and dori tie tassels',
  },
  {
    id: 'magenta-bridal-blouse',
    title: 'Magenta Bridal Blouse Fitting',
    category: 'blouses',
    categoryLabel: 'Bridal & Blouse',
    duration: '0:05',
    src: '/portfolio/magenta-bridal-blouse.mp4',
    poster: '/portfolio/magenta-bridal-blouse.jpg',
    width: 518,
    height: 778,
    description:
      'Studio dress-form check on a vibrant magenta silk bridal blouse featuring embroidered sleeves and back tie.',
    details: ['Embroidered sleeve border', 'Deep scoop back with dori', 'Dress-form drape verification'],
    ariaLabel:
      'Studio video of a tailor adjusting a vibrant magenta bridal blouse with embroidered sleeves on a dress form',
  },
  {
    id: 'portrait-shirt-embroidery',
    title: 'Custom Portrait Shirt Embroidery',
    category: 'embroidery',
    categoryLabel: 'Bespoke Embroidery',
    duration: '0:12',
    src: '/portfolio/portrait-shirt-embroidery.mp4',
    poster: '/portfolio/portrait-shirt-embroidery.jpg',
    width: 518,
    height: 778,
    description:
      'Crisp white formal shirt personalized with detailed crimson portrait artwork and Tamil lettering embroidery.',
    details: ['Custom digitized portrait stitch', 'Clean stabilizer backing', 'Pressed & gift-ready packaging'],
    ariaLabel:
      'Studio video unveiling a custom-embroidered white formal shirt with crimson portrait art and Tamil script',
  },
  {
    id: 'saree-pleating-drape',
    title: 'Pleated Silk Saree & Drape Prep',
    category: 'saree',
    categoryLabel: 'Saree Styling',
    duration: '0:09',
    src: '/portfolio/saree-pleating-drape.mp4',
    poster: '/portfolio/saree-pleating-drape.jpg',
    width: 518,
    height: 800,
    description:
      'Plum and antique-gold zari Kanchipuram silk saree steam-pressed and pre-pleated for effortless draping.',
    details: ['Crisp box-pleat alignment', 'Zari pallu preservation', 'Ready-to-wear drape folding'],
    ariaLabel:
      'Studio video showcasing a rich plum and gold zari silk saree neatly pleated and folded for effortless draping',
  },
]
