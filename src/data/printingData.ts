export interface PrintService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  bindingType: BindingOption;
  defaultSize: string;
  defaultPages: number;
  defaultQuantity: number;
  defaultInterior: InteriorOption;
  sizes: string;
  papers: string;
  binding: string;
  moq: string;
  image: string;
  imageAlt: string;
}

export type BindingOption =
  | 'Paperback (Perfect Bound)'
  | 'Hardcover (Casewrap)'
  | 'Hardcover (Linen + Dust Jacket)'
  | 'Spiral / Wire-O Notebook'
  | 'Custom Journal (Smyth-Sewn)';

export type InteriorOption = 'Black & White' | 'Standard Color' | 'Premium Color';

export interface SamplePriceTier {
  id: string;
  product: string;
  size: string;
  pages: number;
  interior: InteriorOption;
  binding: BindingOption;
  quantity: number;
  unitPriceUsd: string;
  estTotalUsd: string;
  note: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Books' | 'Notebooks' | 'Workshop';
  specs: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  orderSummary: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type PageId =
  | 'home'
  | 'services'
  | 'calculator'
  | 'samples'
  | 'process'
  | 'about'
  | 'reviews'
  | 'faq'
  | 'contact';

export const PAGE_DIRECTORY: { id: PageId; label: string; summary: string }[] = [
  { id: 'services', label: 'Print Services', summary: 'Paperbacks, hardcovers, Wire-O notebooks & planners' },
  { id: 'calculator', label: 'Quote Calculator', summary: 'Configure specs & get an instant USD estimate' },
  { id: 'samples', label: 'Samples & Gallery', summary: 'Finished books, paper stocks & press inspection' },
  { id: 'process', label: 'How It Works', summary: '5 clear steps from PDF upload to US delivery' },
  { id: 'about', label: 'About Us', summary: 'Craftsmanship, offset presses & quality checks' },
  { id: 'reviews', label: 'Client Reviews', summary: 'Feedback from US authors & Etsy stationery brands' },
  { id: 'faq', label: 'FAQ', summary: 'Files, samples, US shipping & payments' },
  { id: 'contact', label: 'Contact', summary: 'Message our print team directly · 24h reply' },
];

export const BRAND_NAME = '[BRAND NAME]';
export const CONTACT_EMAIL = 'davidjoseph.work01@gmail.com';

export const IMAGES = {
  hero: '/src/assets/images/hero_book_printing_1796468220863.jpg',
  paperback: '/src/assets/images/service_paperback_1796468220563.jpg',
  hardcover: '/src/assets/images/service_hardcover_1796468221809.jpg',
  notebooks: '/src/assets/images/service_notebooks_1796468221871.jpg',
  journals: '/src/assets/images/service_journals_1796468222811.jpg',
  workshop: '/src/assets/images/workshop_press_team_1796468223023.jpg',
} as const;

export const PRINT_SERVICES: PrintService[] = [
  {
    id: 'paperback',
    number: '01',
    title: 'Paperback Books',
    subtitle: 'Crisp trade paperbacks for fiction, non-fiction, and self-published titles.',
    bindingType: 'Paperback (Perfect Bound)',
    defaultSize: '6" x 9"',
    defaultPages: 200,
    defaultQuantity: 500,
    defaultInterior: 'Black & White',
    sizes: '5" x 8", 5.5" x 8.5", 6" x 9", 8.5" x 11", or custom trim',
    papers: '50lb–60lb cream or bright white uncoated; 80lb matte/gloss art stock',
    binding: 'PUR or EVA hot-melt perfect binding with matte, gloss, or soft-touch covers',
    moq: '100 copies',
    image: IMAGES.paperback,
    imageAlt: 'Stack of 6x9 inch matte trade paperback books printed on cream paper',
  },
  {
    id: 'hardcover',
    number: '02',
    title: 'Hardcover Books',
    subtitle: 'Retail-ready casewrap and cloth editions built to last on bookshelves.',
    bindingType: 'Hardcover (Casewrap)',
    defaultSize: '6" x 9"',
    defaultPages: 240,
    defaultQuantity: 300,
    defaultInterior: 'Black & White',
    sizes: '5.5" x 8.5", 6" x 9", 8.5" x 11", landscape coffee-table formats',
    papers: '60lb–80lb uncoated woodfree, 90lb–100lb matte art, 2.5mm rigid board',
    binding: 'Smyth-sewn or section-sewn casebound, cloth wrap, dust jacket, foil stamping',
    moq: '100 copies',
    image: IMAGES.hardcover,
    imageAlt: 'Row of cloth-bound and casewrap hardcover books with foil spine lettering',
  },
  {
    id: 'spiral-notebooks',
    number: '03',
    title: 'Spiral & Wire-O Notebooks',
    subtitle: 'Lay-flat workbooks, sketchbooks, and retail stationery for Etsy & Amazon brands.',
    bindingType: 'Spiral / Wire-O Notebook',
    defaultSize: '5.8" x 8.3" (A5)',
    defaultPages: 160,
    defaultQuantity: 250,
    defaultInterior: 'Black & White',
    sizes: '5.8" x 8.3" (A5), 6" x 9", 7" x 10", 8.5" x 11", pocket notebooks',
    papers: '70lb–80lb fountain-pen friendly paper; thick rigid cardstock covers',
    binding: 'Twin-loop metal Wire-O (black, brass, white, silver) or durable coil',
    moq: '150 copies',
    image: IMAGES.notebooks,
    imageAlt: 'Custom Wire-O spiral notebooks open flat showing dotted and lined pages',
  },
  {
    id: 'custom-journals',
    number: '04',
    title: 'Custom Journals & Planners',
    subtitle: 'Bespoke daily planners and guided journals with custom finishing details.',
    bindingType: 'Custom Journal (Smyth-Sewn)',
    defaultSize: '5.8" x 8.3" (A5)',
    defaultPages: 192,
    defaultQuantity: 300,
    defaultInterior: 'Standard Color',
    sizes: '5.8" x 8.3" (A5), 7" x 10", 6" x 9", or bespoke gift dimensions',
    papers: '70lb–80lb ivory or white bleed-resistant stock, vegan leather or linen wrap',
    binding: 'Lay-flat Smyth-sewn binding with elastic band, ribbon marker & back pocket',
    moq: '200 copies',
    image: IMAGES.journals,
    imageAlt: 'Linen-wrapped custom stitched journals and planners with ribbon markers and elastic closures',
  },
];

export const SAMPLE_PRICE_TIERS: SamplePriceTier[] = [
  {
    id: 'tier-pb-500',
    product: 'Trade Paperback (Sample Tier)',
    size: '6" x 9"',
    pages: 200,
    interior: 'Black & White',
    binding: 'Paperback (Perfect Bound)',
    quantity: 500,
    unitPriceUsd: '$2.15',
    estTotalUsd: '$1,075',
    note: '60lb cream · matte cover',
  },
  {
    id: 'tier-pb-1000',
    product: 'Trade Paperback (Bulk Run)',
    size: '6" x 9"',
    pages: 200,
    interior: 'Black & White',
    binding: 'Paperback (Perfect Bound)',
    quantity: 1000,
    unitPriceUsd: '$1.65',
    estTotalUsd: '$1,650',
    note: '60lb cream · matte cover',
  },
  {
    id: 'tier-hc-300',
    product: 'Casewrap Hardcover',
    size: '6" x 9"',
    pages: 240,
    interior: 'Black & White',
    binding: 'Hardcover (Casewrap)',
    quantity: 300,
    unitPriceUsd: '$4.40',
    estTotalUsd: '$1,320',
    note: 'Smyth-sewn · 2.5mm board',
  },
  {
    id: 'tier-hc-color',
    product: 'Full-Color Hardcover',
    size: '8.5" x 11"',
    pages: 120,
    interior: 'Premium Color',
    binding: 'Hardcover (Linen + Dust Jacket)',
    quantity: 500,
    unitPriceUsd: '$5.90',
    estTotalUsd: '$2,950',
    note: '90lb art paper · dust jacket',
  },
  {
    id: 'tier-wireo-250',
    product: 'Wire-O Custom Notebook',
    size: '5.8" x 8.3" (A5)',
    pages: 160,
    interior: 'Black & White',
    binding: 'Spiral / Wire-O Notebook',
    quantity: 250,
    unitPriceUsd: '$2.60',
    estTotalUsd: '$650',
    note: '70lb dotted · twin-loop wire',
  },
  {
    id: 'tier-journal-300',
    product: 'Linen Guided Planner',
    size: '5.8" x 8.3" (A5)',
    pages: 192,
    interior: 'Standard Color',
    binding: 'Custom Journal (Smyth-Sewn)',
    quantity: 300,
    unitPriceUsd: '$3.85',
    estTotalUsd: '$1,155',
    note: 'Ribbon + elastic + foil logo',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero',
    title: 'US Print Collection & Color Proofs',
    caption: 'Finished hardcover, paperback, and linen notebook batch checked against color strips.',
    category: 'Books',
    specs: 'Offset CMYK · Foil Stamping · Matte Lamination',
    image: IMAGES.hero,
    imageAlt: 'Finished hardcover books, paperbacks, and notebooks next to a color calibration proof sheet',
    featured: true,
  },
  {
    id: 'gal-pb',
    title: '6" x 9" Fiction & Non-Fiction Series',
    caption: 'Smooth cream interior sheets with sharp spine lettering and scuff-resistant matte covers.',
    category: 'Books',
    specs: '6" x 9" · 60lb Cream · PUR Perfect Bound',
    image: IMAGES.paperback,
    imageAlt: '6x9 inch matte paperback books stacked neatly',
  },
  {
    id: 'gal-hc',
    title: 'Smyth-Sewn Cloth & Casewrap Editions',
    caption: 'Foil spine stamping and sewn signatures built for bookstore and collector durability.',
    category: 'Books',
    specs: 'Smyth-Sewn · Linen Cloth · Foil Stamp',
    image: IMAGES.hardcover,
    imageAlt: 'Cloth hardcover books with foil stamped spines',
  },
  {
    id: 'gal-wireo',
    title: 'Etsy & Boutique Wire-O Notebooks',
    caption: 'Thick rigid covers with twin-loop metal binding and zero-bleed 70lb dot-grid pages.',
    category: 'Notebooks',
    specs: '5.8" x 8.3" · 70lb Paper · Twin-Loop Wire',
    image: IMAGES.notebooks,
    imageAlt: 'Custom Wire-O spiral notebooks open flat with dotted and lined pages',
  },
  {
    id: 'gal-journal',
    title: 'Custom Planners with Ribbon & Elastic',
    caption: 'Private-label stitched planners featuring color-matched bands and woven bookmarks.',
    category: 'Notebooks',
    specs: 'Lay-Flat Sewn · Linen Wrap · Custom Band',
    image: IMAGES.journals,
    imageAlt: 'Linen custom planners with elastic closures and ribbon bookmarks',
  },
  {
    id: 'gal-workshop',
    title: 'Offset Press & Prepress Inspection',
    caption: 'Production supervisors checking sheet registration and ink density during a press run.',
    category: 'Workshop',
    specs: 'Offset Press · Sheet Inspection · Quality Control',
    image: IMAGES.workshop,
    imageAlt: 'Print operators inspecting full-color press sheets inside the printing workshop',
    featured: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Send files or specs',
    description:
      'Share your trim size, page count, paper preference, and quantity—or upload your print-ready PDF directly in the quote form.',
  },
  {
    stepNumber: '02',
    title: 'Free quote in 24 hours',
    description:
      'Our team sends a clear USD breakdown showing per-unit printing cost plus tracked DHL or FedEx delivery to your US ZIP code.',
  },
  {
    stepNumber: '03',
    title: 'Approve sample or digital proof',
    description:
      'We inspect your bleed, spine width, and margins for free, then send a digital press proof—or mail a physical sample prior to bulk printing.',
  },
  {
    stepNumber: '04',
    title: 'We print, inspect and pack',
    description:
      'Your run is printed, checked piece by piece for clean trim and strong binding, and packed in double-walled export cartons.',
  },
  {
    stepNumber: '05',
    title: 'Tracked delivery to any US address',
    description:
      'Your shipment moves via DHL Express or FedEx with live tracking and commercial customs paperwork handled straight to your door.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Switching our second print run to [BRAND NAME] cut our landed unit cost by 48% compared to our previous US printer—even after DHL air shipping to Austin. The matte cover finish and cream pages matched our bookstore edition.',
    name: 'Hannah Gallagher',
    role: 'Self-Published Author',
    location: 'Austin, Texas',
    orderSummary: '750 copies · 6" x 9" Paperback',
    outcome: '48% lower landed cost',
  },
  {
    id: 'test-2',
    quote:
      'For our Etsy stationery shop, fountain-pen paper quality and Wire-O alignment are everything. Their team sent photos from the press floor, packed every box with corner protectors, and every notebook arrived retail-ready.',
    name: 'David Kowalski',
    role: 'Founder, Northwood Paper Goods (Etsy)',
    location: 'Portland, Oregon',
    orderSummary: '400 units · 5.8" x 8.3" Wire-O & Linen Planners',
    outcome: 'Zero damaged units across 3 reorders',
  },
  {
    id: 'test-3',
    quote:
      'We print small-batch hardcover titles for regional historians and independent essays. [BRAND NAME] handled our Smyth-sewn cloth covers and foil stamping cleanly, answered every email within a day, and hit our launch date.',
    name: 'Miriam Al-Mansoor',
    role: 'Managing Editor, Alder & Ink Press',
    location: 'Chicago, Illinois',
    orderSummary: '300 copies · Hardcover + Dust Jacket',
    outcome: '52% savings vs domestic quote',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-files',
    question: 'What file formats do you need to print my book or notebook?',
    answer:
      'We work best with print-ready PDF files exported at 300 DPI in CMYK (or crisp grayscale for black-and-white interiors) with 0.125-inch bleed on all edges and embedded fonts. If you are unsure about your spine width or cover bleed, send your manuscript PDF and we will provide a free prepress check and exact cover template before you finalize.',
  },
  {
    id: 'faq-samples',
    question: 'Can I order a sample pack or a single custom proof before bulk printing?',
    answer:
      'Yes. You can order our curated Sample Pack containing paper stocks, matte/gloss/soft-touch cover samples, paperback, Smyth-sewn hardcover, and Wire-O bindings shipped straight to your US address. Once you place a bulk order, we also offer a digital press proof for free or a physical printed proof of your exact book.',
  },
  {
    id: 'faq-timeline',
    question: 'How are production and US shipping coordinated?',
    answer:
      'After you approve your final proof, our production and logistics teams schedule printing and tracked door-to-door air shipping via DHL Express or FedEx based on your binding format and run quantity. Full shipment tracking is shared as soon as your cartons dispatch.',
  },
  {
    id: 'faq-payment',
    question: 'Which payment methods do you accept from US clients?',
    answer:
      'We accept Wise, PayPal, and bank wire transfers in USD. Standard production terms are 50% deposit upon proof approval and the remaining 50% once your finished run passes quality inspection and is ready for courier dispatch.',
  },
  {
    id: 'faq-customs',
    question: 'How do customs and import duties work for shipments to the US?',
    answer:
      'We prepare complete customs documentation, packing lists, and commercial invoices using the correct Harmonized Tariff codes. Under current US customs schedules (HTS Chapter 4901), printed books entering the United States are typically duty-free, and DHL or FedEx handle clearance right to your doorstep or fulfillment warehouse.',
  },
  {
    id: 'faq-quality',
    question: 'What happens if there is a printing defect or shipping damage?',
    answer:
      'Every batch goes through a manual trim, ink-density, and binding pull check before shipping, and cartons are double-boxed with corner guards and moisture wrapping. In the rare event that books arrive with a verified manufacturing defect or transit damage, notify us with photos promptly upon arrival and we will reprint and air-ship replacements at zero cost to you.',
  },
];
