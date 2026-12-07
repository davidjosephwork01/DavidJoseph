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

export type BindingOption =
  | 'Paperback (Perfect Bound)'
  | 'Hardcover (Casewrap)'
  | 'Hardcover (Linen + Dust Jacket)'
  | 'Spiral / Wire-O Notebook'
  | 'Custom Journal (Smyth-Sewn)';

export type InteriorOption = 'Black & White' | 'Standard Color' | 'Premium Color';

export interface PrintService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  iconKey: ServiceIconKey;
  bindingType: BindingOption;
  sizes: string;
  papers: string;
  binding: string;
  image: string;
  imageAlt: string;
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

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type PageId = 'home' | 'services' | 'about' | 'contact';

export const PAGE_DIRECTORY: { id: PageId; label: string; summary: string }[] = [
  { id: 'home', label: 'Home', summary: 'Quality-first book printing, delivered worldwide' },
  { id: 'services', label: 'Services', summary: 'All Print Books, Booklets, Comics, Magazines, Notebooks & more' },
  { id: 'about', label: 'About', summary: 'Craftsmanship, careful checks & worldwide service' },
  { id: 'contact', label: 'Contact', summary: 'Message our print team directly' },
];

export const BRAND_NAME = '[BRAND NAME]';
export const CONTACT_EMAIL = 'contact@example.com';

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
    sizes: '5" x 8", 5.5" x 8.5", 6" x 9", 8.5" x 11", or custom trim',
    papers: '50lb–60lb cream or white uncoated; 80lb matte/gloss art stock',
    binding: 'PUR perfect bound, Smyth-sewn hardcover, cloth wrap & dust jacket',
    image: IMAGES.hero,
    imageAlt: 'Printed hardcover and paperback books arranged on a studio workbench',
  },
  {
    id: 'booklets',
    number: '02',
    title: 'Booklets',
    subtitle: 'Crisp multi-page product catalogs, event guides, lookbooks, and promotional print booklets.',
    iconKey: 'booklets',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: '5.5" x 8.5", 6" x 9", 8.5" x 11", or custom folded dimensions',
    papers: '70lb–100lb gloss or silk coated text with 80lb–100lb self or cardstock cover',
    binding: 'Saddle-stitched, square-spine booklet, or PUR bound',
    image: IMAGES.booklets,
    imageAlt: 'Custom printed multi-page booklets fanned neatly on a neutral surface',
  },
  {
    id: 'childrens-books',
    number: '03',
    title: "Children's Books",
    subtitle: 'Vibrant picture books and durable editions with rich color reproduction and sturdy binding.',
    iconKey: 'children',
    bindingType: 'Hardcover (Casewrap)',
    sizes: '8" x 8", 8" x 10", 8.5" x 8.5", 8.5" x 11", landscape formats',
    papers: '80lb–100lb heavy matte or gloss coated art paper with scuff-resistant lamination',
    binding: 'Smyth-sewn hardcover, padded cover, casewrap, or stitched paperback',
    image: IMAGES.childrensBooks,
    imageAlt: "Illustrated hardcover children's picture books stacked neatly with one open flat",
  },
  {
    id: 'coloring-books',
    number: '04',
    title: 'Coloring Books',
    subtitle: 'Thick bleed-resistant pages designed for markers, colored pencils, and crisp line art.',
    iconKey: 'coloring',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: '8" x 10", 8.5" x 11", 8.5" x 8.5" square coloring formats',
    papers: '70lb–90lb thick bright white uncoated offset stock (low bleed-through)',
    binding: 'PUR perfect bound, perforated tear-out sheets, or lay-flat Wire-O',
    image: IMAGES.coloringBooks,
    imageAlt: 'Open coloring book showing crisp black line-art illustrations on thick white paper',
  },
  {
    id: 'comic-books',
    number: '05',
    title: 'Comic Books',
    subtitle: 'Graphic novels, indie single issues, and manga volumes printed with sharp ink blacks and vivid color.',
    iconKey: 'comics',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: '6.625" x 10.25" standard comic trim, 6" x 9", 5" x 7.5" manga trim',
    papers: '70lb–80lb gloss or matte art paper, or uncoated cream stock for manga',
    binding: 'Saddle-stitched single issues or PUR perfect-bound trade paperbacks',
    image: IMAGES.comicBooks,
    imageAlt: 'Printed graphic novels and comic books arranged cleanly on a studio table',
  },
  {
    id: 'educational-books',
    number: '06',
    title: 'Educational Books',
    subtitle: 'Textbooks, study workbooks, and training manuals built for daily classroom and desk use.',
    iconKey: 'educational',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: '6" x 9", 7" x 10", 8.5" x 11" standard workbook & textbook trim',
    papers: '55lb–70lb high-opacity uncoated stock easy to write on with pen or pencil',
    binding: 'Heavy-duty PUR perfect bound, Smyth-sewn textbook, or spiral workbook',
    image: IMAGES.educationalBooks,
    imageAlt: 'Stack of printed educational textbooks and study workbooks with crisp spines',
  },
  {
    id: 'magazines',
    number: '07',
    title: 'Magazines',
    subtitle: 'Independent zines, art journals, and quarterly publications with crisp folds and accurate color.',
    iconKey: 'magazines',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: '8.5" x 11", 8" x 10.5", or custom editorial trim sizes',
    papers: '70lb–80lb silk/gloss interior with 100lb matte, gloss, or soft-touch cover',
    binding: 'PUR square-spine perfect binding or heavy-duty saddle stitching',
    image: IMAGES.magazines,
    imageAlt: 'Minimalist printed editorial magazines arranged cleanly on a studio surface',
  },
  {
    id: 'notebooks',
    number: '08',
    title: 'Notebooks',
    subtitle: 'Lay-flat Wire-O, spiral, and stitched notebooks crafted for stationery brands and corporate teams.',
    iconKey: 'notebooks',
    bindingType: 'Spiral / Wire-O Notebook',
    sizes: '5.8" x 8.3" (A5), 6" x 9", 7" x 10", 8.5" x 11", pocket sizes',
    papers: '70lb–80lb fountain-pen friendly ivory or white stock (lined, dot-grid, blank)',
    binding: 'Twin-loop Wire-O (black, brass, white, silver), spiral coil, or stitched',
    image: IMAGES.notebooks,
    imageAlt: 'Custom Wire-O notebooks opened flat showing dotted and lined pages',
  },
  {
    id: 'storybook',
    number: '09',
    title: 'Storybook',
    subtitle: 'Illustrated keepsake storybooks and anthology editions with linen wraps, foil stamping, and sewn pages.',
    iconKey: 'storybook',
    bindingType: 'Hardcover (Linen + Dust Jacket)',
    sizes: '8" x 10", 8.5" x 11", 6" x 9", or custom keepsake formats',
    papers: '80lb–100lb archival matte art or warm cream paper with ribbon marker',
    binding: 'Smyth-sewn lay-flat hardcover, linen cloth wrap, dust jacket & foil stamping',
    image: IMAGES.storybook,
    imageAlt: 'Linen-bound Smyth-sewn hardcover storybooks with ribbon bookmarks',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero',
    title: 'Print Collection & Color Proofs',
    caption: 'Finished hardcover, paperback, and linen notebook batches checked against color calibration strips.',
    category: 'Books',
    specs: 'CMYK Calibration · Foil Stamping · Matte Lamination',
    image: IMAGES.hero,
    imageAlt: 'Finished hardcover books, paperbacks, and notebooks next to a color calibration proof sheet',
    featured: true,
  },
  {
    id: 'gal-pb',
    title: 'Trade Paperback Editions',
    caption: 'Smooth cream interior sheets with sharp spine lettering and scuff-resistant matte covers.',
    category: 'Books',
    specs: '6" x 9" · 60lb Cream · PUR Perfect Bound',
    image: IMAGES.paperback,
    imageAlt: 'Matte trade paperback books stacked neatly with clean spine edges',
  },
  {
    id: 'gal-hc',
    title: 'Smyth-Sewn Cloth & Casewrap Editions',
    caption: 'Foil spine stamping and sewn signatures built for lasting durability on any bookshelf.',
    category: 'Books',
    specs: 'Smyth-Sewn · Linen Cloth · Foil Stamp',
    image: IMAGES.hardcover,
    imageAlt: 'Cloth-bound hardcover books with foil-stamped spines',
  },
  {
    id: 'gal-wireo',
    title: 'Boutique Wire-O Notebooks',
    caption: 'Thick rigid covers with twin-loop metal binding and zero-bleed 70lb dot-grid pages.',
    category: 'Notebooks',
    specs: '5.8" x 8.3" · 70lb Paper · Twin-Loop Wire',
    image: IMAGES.notebooks,
    imageAlt: 'Custom Wire-O spiral notebooks open flat with dotted and lined pages',
  },
  {
    id: 'gal-journal',
    title: 'Custom Planners with Ribbon & Elastic',
    caption: 'Custom stitched planners featuring color-matched bands and woven ribbon bookmarks.',
    category: 'Notebooks',
    specs: 'Lay-Flat Sewn · Linen Wrap · Custom Band',
    image: IMAGES.journals,
    imageAlt: 'Linen custom planners with elastic closures and ribbon bookmarks',
  },
  {
    id: 'gal-workshop',
    title: 'Press & Prepress Quality Inspection',
    caption: 'Production supervisors checking sheet registration and ink density during a print run.',
    category: 'Workshop',
    specs: 'Sheet Inspection · Ink Registration · Quality Control',
    image: IMAGES.workshop,
    imageAlt: 'Print specialists inspecting freshly printed color sheets at the inspection table',
    featured: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Send files or specs',
    description:
      'Share your trim size, page count, paper preference, and quantity—or reach out with your print-ready PDF via our contact form.',
  },
  {
    stepNumber: '02',
    title: 'Free file check & itemized quote',
    description:
      'We review your bleed, spine width, and margins at no charge and send a clear itemized quote including printing and tracked worldwide shipping.',
  },
  {
    stepNumber: '03',
    title: 'Approve sample or digital proof',
    description:
      'Review a digital press proof—or order a physical sample pack or custom proof—before full production begins.',
  },
  {
    stepNumber: '04',
    title: 'Print, inspect and pack',
    description:
      'Your run is printed with strict color and registration care, checked piece by piece for trim and binding strength, and packed in protective export cartons.',
  },
  {
    stepNumber: '05',
    title: 'Tracked worldwide delivery',
    description:
      'Your cartons ship via reliable international courier partners with end-to-end tracking straight to your destination address.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-files',
    question: 'What file formats do you need to print my book or notebook?',
    answer:
      'We work best with print-ready PDF files exported at 300 DPI in CMYK (or crisp grayscale for black-and-white interiors) with 0.125-inch bleed on all edges and embedded fonts. If you are unsure about your spine width or cover bleed, share your manuscript PDF and we will perform a free prepress check before printing.',
  },
  {
    id: 'faq-samples',
    question: 'Can I order a sample pack or a custom proof before bulk printing?',
    answer:
      'Yes. You can order our curated Sample Pack containing paper weight swatches, matte/gloss/soft-touch cover finishes, and finished paperback, hardcover, and Wire-O bindings shipped worldwide. Before a full production run, we also provide a digital press proof or can arrange a custom printed proof of your book.',
  },
  {
    id: 'faq-shipping',
    question: 'Do you ship worldwide and how is delivery handled?',
    answer:
      'Yes, we ship printed books and custom notebooks worldwide. Finished orders are packed in moisture-protected, double-walled export cartons with corner protection and dispatched door-to-door through reliable international courier partners with live tracking.',
  },
  {
    id: 'faq-payment',
    question: 'What payment methods do you accept?',
    answer:
      'We accept international bank wire transfers and widely used online payment services. Clear payment milestones and currency options are included in your itemized quote prior to production.',
  },
  {
    id: 'faq-customs',
    question: 'How do customs and import duties work for international shipments?',
    answer:
      'We help prepare standard international shipping documentation, packing lists, and commercial invoices for every dispatch. Import duties, VAT, and local customs fees depend on the destination country and its local regulations.',
  },
  {
    id: 'faq-quality',
    question: 'What happens if there is a printing defect or transit damage?',
    answer:
      'Every batch goes through trim, ink-density, and binding strength checks before dispatch, and cartons are packed carefully for international transit. In the rare event that copies arrive with a verified manufacturing defect or transit damage, share photos promptly upon arrival and we will work quickly to replace them.',
  },
];

export const COUNTRIES: string[] = [
  'Afghanistan',
  'Albania',
  'Algeria',
  'Andorra',
  'Angola',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Australia',
  'Austria',
  'Azerbaijan',
  'Bahamas',
  'Bahrain',
  'Bangladesh',
  'Barbados',
  'Belarus',
  'Belgium',
  'Belize',
  'Benin',
  'Bhutan',
  'Bolivia',
  'Bosnia and Herzegovina',
  'Botswana',
  'Brazil',
  'Brunei',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cabo Verde',
  'Cambodia',
  'Cameroon',
  'Canada',
  'Central African Republic',
  'Chad',
  'Chile',
  'China',
  'Colombia',
  'Comoros',
  'Congo',
  'Costa Rica',
  'Croatia',
  'Cuba',
  'Cyprus',
  'Czech Republic',
  'Denmark',
  'Djibouti',
  'Dominica',
  'Dominican Republic',
  'Ecuador',
  'Egypt',
  'El Salvador',
  'Equatorial Guinea',
  'Eritrea',
  'Estonia',
  'Eswatini',
  'Ethiopia',
  'Fiji',
  'Finland',
  'France',
  'Gabon',
  'Gambia',
  'Georgia',
  'Germany',
  'Ghana',
  'Greece',
  'Grenada',
  'Guatemala',
  'Guinea',
  'Guinea-Bissau',
  'Guyana',
  'Haiti',
  'Honduras',
  'Hungary',
  'Iceland',
  'India',
  'Indonesia',
  'Iran',
  'Iraq',
  'Ireland',
  'Israel',
  'Italy',
  'Jamaica',
  'Japan',
  'Jordan',
  'Kazakhstan',
  'Kenya',
  'Kiribati',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Latvia',
  'Lebanon',
  'Lesotho',
  'Liberia',
  'Libya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Madagascar',
  'Malawi',
  'Malaysia',
  'Maldives',
  'Mali',
  'Malta',
  'Marshall Islands',
  'Mauritania',
  'Mauritius',
  'Mexico',
  'Micronesia',
  'Moldova',
  'Monaco',
  'Mongolia',
  'Montenegro',
  'Morocco',
  'Mozambique',
  'Myanmar',
  'Namibia',
  'Nauru',
  'Nepal',
  'Netherlands',
  'New Zealand',
  'Nicaragua',
  'Niger',
  'Nigeria',
  'North Korea',
  'North Macedonia',
  'Norway',
  'Oman',
  'Pakistan',
  'Palau',
  'Palestine',
  'Panama',
  'Papua New Guinea',
  'Paraguay',
  'Peru',
  'Philippines',
  'Poland',
  'Portugal',
  'Qatar',
  'Romania',
  'Russia',
  'Rwanda',
  'Saint Kitts and Nevis',
  'Saint Lucia',
  'Saint Vincent and the Grenadines',
  'Samoa',
  'San Marino',
  'Sao Tome and Principe',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'Seychelles',
  'Sierra Leone',
  'Singapore',
  'Slovakia',
  'Slovenia',
  'Solomon Islands',
  'Somalia',
  'South Africa',
  'South Korea',
  'South Sudan',
  'Spain',
  'Sri Lanka',
  'Sudan',
  'Suriname',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Tanzania',
  'Thailand',
  'Timor-Leste',
  'Togo',
  'Tonga',
  'Trinidad and Tobago',
  'Tunisia',
  'Turkey',
  'Turkmenistan',
  'Tuvalu',
  'Uganda',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Uruguay',
  'Uzbekistan',
  'Vanuatu',
  'Vatican City',
  'Venezuela',
  'Vietnam',
  'Yemen',
  'Zambia',
  'Zimbabwe',
];
