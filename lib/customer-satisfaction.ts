export interface CustomerPortrait {
  id: string
  title: string
  tag: string
  caption: string
  src: string
  width: number
  height: number
  alt: string
  objectPosition?: string
}

export const customerPortraits: CustomerPortrait[] = [
  {
    id: 'bridal-kanchipuram-saree',
    title: 'Bridal Kanchipuram Silk & Zari Blouse',
    tag: 'Bridal Styling',
    caption: 'Heavily hand-embroidered bridal blouse paired with a gold-pink Kanchipuram weave.',
    src: '/customers/bridal-kanchipuram-saree.jpg',
    width: 512,
    height: 863,
    alt: 'Bride smiling in a gold and pink Kanchipuram silk saree with a custom heavily embroidered bridal blouse',
    objectPosition: 'center 2%',
  },
  {
    id: 'magenta-star-lehenga',
    title: 'Magenta Star-Motif Half-Saree',
    tag: 'Festive Couture',
    caption: 'Hand-embroidered silver star motifs across a tailored magenta lehenga and ivory dupatta.',
    src: '/customers/magenta-star-lehenga.jpg',
    width: 461,
    height: 826,
    alt: 'Happy customer outdoors wearing a custom magenta star-embroidered lehenga skirt and ivory gold-bordered dupatta',
    objectPosition: 'center 16%',
  },
  {
    id: 'sisters-pattu-pavadai',
    title: 'Twinning Teal Pattu Pavadai',
    tag: 'Kids Custom Wear',
    caption: 'Matching teal and copper-zari silk frocks tailored for two smiling sisters.',
    src: '/customers/sisters-pattu-pavadai.jpg',
    width: 691,
    height: 844,
    alt: 'Two young sisters smiling together in matching custom-stitched teal and copper-zari silk pattu pavadai dresses',
    objectPosition: 'center 4%',
  },
  {
    id: 'plum-embroidered-saree',
    title: 'Deep Plum Embroidered Saree',
    tag: 'Saree & Blouse',
    caption: 'Rich plum saree with scalloped gold embroidery and a custom-fitted elbow-sleeve blouse.',
    src: '/customers/plum-embroidered-saree.jpg',
    width: 461,
    height: 826,
    alt: 'Smiling client wearing a deep plum embroidered-border saree with a custom-fitted plum blouse',
    objectPosition: 'center 18%',
  },
  {
    id: 'lavender-scalloped-saree',
    title: 'Lavender Scalloped Organza Saree',
    tag: 'Custom Fit',
    caption: 'Soft pastel lavender scalloped saree styled with a square-neck tailored blouse.',
    src: '/customers/lavender-scalloped-saree.jpg',
    width: 461,
    height: 826,
    alt: 'Client smiling in a soft lavender scalloped-border saree paired with a square-neck custom blouse',
    objectPosition: 'center 16%',
  },
  {
    id: 'navy-checked-saree',
    title: 'Navy Checked Silk & Teal Blouse',
    tag: 'Traditional Drape',
    caption: 'Crisp traditional saree drape paired with a contrast teal zari-border blouse.',
    src: '/customers/navy-checked-saree.jpg',
    width: 512,
    height: 863,
    alt: 'Happy customer smiling in a navy checkered saree paired with a teal zari-border blouse and gold waist belt',
    objectPosition: 'center 16%',
  },
  {
    id: 'ivory-crimson-gown',
    title: 'Ivory & Crimson Brocade Gown',
    tag: 'Bespoke Gown',
    caption: 'Scalloped crimson brocade yoke and matching sleeve cuffs on a pleated ivory silk gown.',
    src: '/customers/ivory-crimson-gown.jpg',
    width: 673,
    height: 787,
    alt: 'Young woman in a custom ivory pleated silk gown featuring a crimson brocade scalloped yoke and cuffs',
    objectPosition: 'center 6%',
  },
  {
    id: 'cream-silk-saree',
    title: 'Cream Handloom Silk & Scallop Blouse',
    tag: 'Minimal Elegance',
    caption: 'Effortless cream handloom silk saree finished with delicate scalloped sleeve edges.',
    src: '/customers/cream-silk-saree.jpg',
    width: 461,
    height: 826,
    alt: 'Client in a cream handloom silk saree with a custom scalloped-edge blouse standing beside bougainvillea blooms',
    objectPosition: 'center 16%',
  },
]
