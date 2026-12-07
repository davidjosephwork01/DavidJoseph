export type ServiceIconKey =
  | 'books'
  | 'booklets'
  | 'children'
  | 'coloring'
  | 'comics'
  | 'educational'
  | 'magazines'
  | 'notebooks'
  | 'storybook';

export interface PrintService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  iconKey: ServiceIconKey;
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

export type PageId = 'home' | 'services' | 'about' | 'contact' | 'calculator';

export const PAGE_DIRECTORY: { id: PageId; label: string; summary: string }[] = [
  { id: 'home', label: 'Home', summary: 'Custom book printing for US authors and publishers' },
  { id: 'services', label: 'Services', summary: 'All Print Books, Booklets, Comics, Magazines, Notebooks & more' },
  { id: 'about', label: 'About', summary: 'Craftsmanship, offset presses & quality checks' },
  { id: 'contact', label: 'Contact', summary: 'Message our print team directly' },
];

export const BRAND_NAME = 'david.work';
export const CONTACT_EMAIL = 'davidjoseph.work01@gmail.com';

export const IMAGES = {
  hero: '/src/assets/images/hero_book_printing_1796468220863.jpg',
  paperback: '/src/assets/images/service_paperback_1796468220563.jpg',
  hardcover: '/src/assets/images/service_hardcover_1796468221809.jpg',
  notebooks: '/src/assets/images/service_notebooks_1796468221871.jpg',
  journals: '/src/assets/images/service_journals_1796468222811.jpg',
  workshop: '/src/assets/images/workshop_press_team_1796468223023.jpg',
  booklets: '/src/assets/images/service_booklets_1796637555260.jpg',
  childrensBooks: '/src/assets/images/service_childrens_books_1796637556653.jpg',
  coloringBooks: '/src/assets/images/service_coloring_books_1796637557047.jpg',
  comicBooks: '/src/assets/images/service_comic_books_1796637556814.jpg',
  educationalBooks: '/src/assets/images/service_educational_books_1796637557014.jpg',
  magazines: '/src/assets/images/service_magazines_1796637557204.jpg',
  storybook: '/src/assets/images/service_storybook_1796637557935.jpg',
} as const;

export const PRINT_SERVICES: PrintService[] = [
  {
    id: 'all-print-books',
    number: '01',
    title: 'All Print Books',
    subtitle: 'Trade paperbacks, casewrap hardcovers, and cloth-bound editions for fiction and non-fiction authors.',
    iconKey: 'books',
    bindingType: 'Paperback (Perfect Bound)',
    defaultSize: '6" x 9"',
    defaultPages: 200,
    defaultQuantity: 500,
    defaultInterior: 'Black & White',
    sizes: '5" x 8", 5.5" x 8.5", 6" x 9", 8.5" x 11", or custom trim',
    papers: '50lb–60lb cream or white uncoated; 80lb matte/gloss art stock',
    binding: 'PUR perfect bound, Smyth-sewn hardcover, cloth wrap & dust jacket',
    moq: '100 copies',
    image: IMAGES.hero,
    imageAlt: 'Printed hardcover and paperback books on studio workbench',
  },
  {
    id: 'booklets',
    number: '02',
    title: 'Booklets',
    subtitle: 'Crisp multi-page product catalogs, event guides, lookbooks, and promotional print booklets.',
    iconKey: 'booklets',
    bindingType: 'Paperback (Perfect Bound)',
    defaultSize: '5.5" x 8.5"',
    defaultPages: 48,
    defaultQuantity: 250,
    defaultInterior: 'Standard Color',
    sizes: '5.5" x 8.5", 6" x 9", 8.5" x 11", or custom folded dimensions',
    papers: '70lb–100lb gloss or silk coated text with 80lb–100lb self or cardstock cover',
    binding: 'Saddle-stitched (stapled spine), square-spine booklet, or PUR bound',
    moq: '100 copies',
    image: IMAGES.booklets,
    imageAlt: 'Custom printed multi-page booklets',
  },
  {
    id: 'childrens-books',
    number: '03',
    title: "Children's Books",
    subtitle: 'Vibrant picture books and board-style editions with rich color reproduction and durable binding.',
    iconKey: 'children',
    bindingType: 'Hardcover (Casewrap)',
    defaultSize: '8.5" x 11"',
    defaultPages: 40,
    defaultQuantity: 300,
    defaultInterior: 'Premium Color',
    sizes: '8" x 8", 8" x 10", 8.5" x 8.5", 8.5" x 11", landscape formats',
    papers: '80lb–100lb heavy matte or gloss coated art paper with scuff-proof lamination',
    binding: 'Smyth-sewn hardcover, padded cover, casewrap, or stitched paperback',
    moq: '100 copies',
    image: IMAGES.childrensBooks,
    imageAlt: "Full-color hardcover children's books",
  },
  {
    id: 'coloring-books',
    number: '04',
    title: 'Coloring Books',
    subtitle: 'Thick bleed-resistant pages designed for markers, colored pencils, and crayons with clean line art.',
    iconKey: 'coloring',
    bindingType: 'Paperback (Perfect Bound)',
    defaultSize: '8.5" x 11"',
    defaultPages: 96,
    defaultQuantity: 300,
    defaultInterior: 'Black & White',
    sizes: '8" x 10", 8.5" x 11", 8.5" x 8.5" square coloring formats',
    papers: '70lb–90lb thick bright white uncoated offset stock (low bleed-through)',
    binding: 'PUR perfect bound, perforated tear-out sheets, or lay-flat Wire-O',
    moq: '150 copies',
    image: IMAGES.coloringBooks,
    imageAlt: 'Thick white paper coloring books',
  },
  {
    id: 'comic-books',
    number: '05',
    title: 'Comic Books',
    subtitle: 'Graphic novels, indie single issues, and manga volumes printed with sharp ink blacks and vivid CMYK color.',
    iconKey: 'comics',
    bindingType: 'Paperback (Perfect Bound)',
    defaultSize: '6" x 9"',
    defaultPages: 64,
    defaultQuantity: 500,
    defaultInterior: 'Premium Color',
    sizes: '6.625" x 10.25" US comic trim, 6" x 9", 5" x 7.5" manga trim',
    papers: '70lb–80lb gloss or matte art paper, or uncoated cream stock for manga',
    binding: 'Saddle-stitched single issues or PUR perfect-bound trade paperbacks',
    moq: '100 copies',
    image: IMAGES.comicBooks,
    imageAlt: 'Printed comic books and graphic novels',
  },
  {
    id: 'educational-books',
    number: '06',
    title: 'Educational Books',
    subtitle: 'Textbooks, study workbooks, test-prep guides, and training manuals built for daily classroom use.',
    iconKey: 'educational',
    bindingType: 'Paperback (Perfect Bound)',
    defaultSize: '8.5" x 11"',
    defaultPages: 220,
    defaultQuantity: 500,
    defaultInterior: 'Standard Color',
    sizes: '6" x 9", 7" x 10", 8.5" x 11" standard workbook & textbook trim',
    papers: '55lb–70lb high-opacity uncoated stock easy to write on with pen or pencil',
    binding: 'Heavy-duty PUR perfect bound, Smyth-sewn textbook, or spiral workbook',
    moq: '100 copies',
    image: IMAGES.educationalBooks,
    imageAlt: 'Educational textbooks and workbooks',
  },
  {
    id: 'magazines',
    number: '07',
    title: 'Magazines',
    subtitle: 'Independent zines, art journals, and quarterly publications with newsstand-grade color and crisp folds.',
    iconKey: 'magazines',
    bindingType: 'Paperback (Perfect Bound)',
    defaultSize: '8.5" x 11"',
    defaultPages: 80,
    defaultQuantity: 500,
    defaultInterior: 'Premium Color',
    sizes: '8.5" x 11", 8" x 10.5", or custom editorial trim sizes',
    papers: '70lb–80lb silk/gloss interior with 100lb matte, gloss, or soft-touch cover',
    binding: 'PUR square-spine perfect binding or heavy-duty saddle stitching',
    moq: '150 copies',
    image: IMAGES.magazines,
    imageAlt: 'Full-color printed editorial magazines',
  },
  {
    id: 'notebooks',
    number: '08',
    title: 'Notebooks',
    subtitle: 'Lay-flat Wire-O, spiral, and stitched retail notebooks for Etsy shops, Amazon brands, and corporate gifts.',
    iconKey: 'notebooks',
    bindingType: 'Spiral / Wire-O Notebook',
    defaultSize: '5.8" x 8.3" (A5)',
    defaultPages: 160,
    defaultQuantity: 250,
    defaultInterior: 'Black & White',
    sizes: '5.8" x 8.3" (A5), 6" x 9", 7" x 10", 8.5" x 11", pocket sizes',
    papers: '70lb–80lb fountain-pen friendly ivory or white stock (lined, dot-grid, blank)',
    binding: 'Twin-loop Wire-O (black, brass, white, silver), spiral coil, or stitched',
    moq: '150 copies',
    image: IMAGES.notebooks,
    imageAlt: 'Custom Wire-O and stitched notebooks',
  },
  {
    id: 'storybook',
    number: '09',
    title: 'Storybook',
    subtitle: 'Illustrated keepsake storybooks and anthology editions with linen wraps, foil stamping, and sewn pages.',
    iconKey: 'storybook',
    bindingType: 'Hardcover (Linen + Dust Jacket)',
    defaultSize: '8.5" x 11"',
    defaultPages: 48,
    defaultQuantity: 300,
    defaultInterior: 'Premium Color',
    sizes: '8" x 10", 8.5" x 11", 6" x 9", or custom keepsake formats',
    papers: '80lb–100lb archival matte art or warm cream paper with ribbon marker',
    binding: 'Smyth-sewn lay-flat hardcover, linen cloth wrap, dust jacket & gold/black foil',
    moq: '100 copies',
    image: IMAGES.storybook,
    imageAlt: 'Hardcover illustrated storybook editions',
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
      'Switching our second print run to david.work cut our landed unit cost by 48% compared to our previous US printer—even after DHL air shipping to Austin. The matte cover finish and cream pages matched our bookstore edition.',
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
      'We print small-batch hardcover titles for regional historians and independent essays. david.work handled our Smyth-sewn cloth covers and foil stamping cleanly, answered every email within a day, and hit our launch date.',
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
