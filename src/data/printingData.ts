export type ServiceIconKey =
  | 'books'
  | 'booklets'
  | 'children'
  | 'coloring'
  | 'comics'
  | 'educational'
  | 'magazines'
  | 'notebooks'
  | 'storybook'
  | 'calendars'
  | 'diary'
  | 'idCards'
  | 'visitingCards'
  | 'worksheets'
  | 'pens'
  | 'panaflex'
  | 'yearbook';

export type ServiceCategory =
  | 'Books & Publications'
  | 'Education & Worksheets'
  | 'Notebooks, Diaries, Pens & Calendars'
  | 'Cards, Panaflex & Print Identity';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Books & Publications',
  'Education & Worksheets',
  'Notebooks, Diaries, Pens & Calendars',
  'Cards, Panaflex & Print Identity',
];

export interface CategoryCardInfo {
  category: ServiceCategory;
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

export interface PrintService {
  id: string;
  number: string;
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  subtitle: string;
  iconKey: ServiceIconKey;
  bindingType: BindingOption;
  sizes: string;
  papers: string;
  binding: string;
  image: string;
  imageAlt: string;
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

export interface WorkItem {
  id: string;
  title: string;
  category: ServiceCategory | 'Press & Inspection';
  description: string;
  image: string;
  imageAlt: string;
}

export type PageId = 'home' | 'services' | 'works' | 'pricing' | 'about' | 'contact';

export const PAGE_DIRECTORY: { id: PageId; label: string; summary: string }[] = [
  { id: 'home', label: 'Home', summary: 'Quality-first bulk printing, delivered worldwide' },
  { id: 'services', label: 'Services', summary: 'Books, Worksheets, Notebooks, Diaries, Calendars & Cards' },
  { id: 'works', label: 'Our Works', summary: 'Finished books, notebooks, diaries, calendars, cards & press work' },
  { id: 'pricing', label: 'Pricing', summary: 'Bulk printing rates — Coming Soon' },
  { id: 'about', label: 'About', summary: 'Craftsmanship, careful checks & worldwide service' },
  { id: 'contact', label: 'Contact', summary: 'Message our print team directly' },
];

export const BRAND_NAME = 'David.work';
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
  comicBooks: '/assets/aistudio/Vivid_Open_Comic_Book_Mockup_e37e66f1.webp',
  educationalBooks: '/src/assets/images/service_educational_books_1796637557014.jpg',
  magazines: '/src/assets/images/service_magazines_1796637557204.jpg',
  storybook: '/assets/aistudio/August_Field_Photo_Books_2ff9f624.webp',
  printBook: '/assets/aistudio/LOR___OWL_Forest_Tales_Book_Cover__1__b632e660.webp',
  customCalendars: '/src/assets/images/service_custom_calendars_1796640405527.jpg',
  customDiary: '/src/assets/images/service_custom_diary_1796640405588.jpg',
  customIdCards: '/src/assets/images/service_id_cards_ribbons_1796814624943.jpg',
  customVisitingCards: '/src/assets/images/service_custom_visiting_cards_1796640405407.jpg',
  schoolWorksheets: '/src/assets/images/service_school_worksheets_1796640405429.jpg',
  customPens: '/src/assets/images/service_custom_pens_1796814623727.jpg',
  panaflex: '/src/assets/images/service_panaflex_1796814623917.jpg',
  yearbook: '/src/assets/images/service_yearbook_1796974938174.jpg',
} as const;

export const CATEGORY_SHOWCASE: CategoryCardInfo[] = [
  {
    category: 'Books & Publications',
    image: IMAGES.hardcover,
    imageAlt: 'Smyth-sewn cloth hardcovers and printed book editions',
  },
  {
    category: 'Education & Worksheets',
    image: IMAGES.educationalBooks,
    imageAlt: 'Printed educational textbooks, study workbooks, and school worksheets',
  },
  {
    category: 'Notebooks, Diaries, Pens & Calendars',
    image: IMAGES.customDiary,
    imageAlt: 'Custom hardcover diaries, pens, Wire-O notebooks, and printed calendars',
  },
  {
    category: 'Cards, Panaflex & Print Identity',
    image: IMAGES.customVisitingCards,
    imageAlt: 'Custom visiting cards, ID cards with ribbons, and printed panaflex banners',
  },
];

export const PRINT_SERVICES: PrintService[] = [
  {
    id: 'all-print-books',
    number: '01',
    category: 'Books & Publications',
    title: 'All Print Books',
    shortDescription: 'Paperbacks, casewrap & cloth hardcovers.',
    subtitle: 'Trade paperbacks, casewrap hardcovers, and cloth-bound editions for fiction and non-fiction authors.',
    iconKey: 'books',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: '5" x 8", 5.5" x 8.5", 6" x 9", 8.5" x 11", or custom trim',
    papers: '50lb–60lb cream or white uncoated; 80lb matte/gloss art stock',
    binding: 'PUR perfect bound, Smyth-sewn hardcover, cloth wrap & dust jacket',
    image: IMAGES.printBook,
    imageAlt: 'Illustrated hardcover book edition with printed cover and spine',
  },
  {
    id: 'booklets',
    number: '02',
    category: 'Books & Publications',
    title: 'Booklets',
    shortDescription: 'Crisp catalogs, lookbooks & guides.',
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
    category: 'Books & Publications',
    title: "Children's Books",
    shortDescription: 'Vibrant color & sturdy binding.',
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
    category: 'Books & Publications',
    title: 'Coloring Books',
    shortDescription: 'Thick bleed-resistant line-art pages.',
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
    category: 'Books & Publications',
    title: 'Comic Books',
    shortDescription: 'Sharp blacks & vivid color panels.',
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
    id: 'magazines',
    number: '06',
    category: 'Books & Publications',
    title: 'Magazines',
    shortDescription: 'Editorial issues with clean folds.',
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
    id: 'storybook',
    number: '07',
    category: 'Books & Publications',
    title: 'Storybook',
    shortDescription: 'Linen wraps, sewn pages & foil.',
    subtitle: 'Illustrated keepsake storybooks and anthology editions with linen wraps, foil stamping, and sewn pages.',
    iconKey: 'storybook',
    bindingType: 'Hardcover (Linen + Dust Jacket)',
    sizes: '8" x 10", 8.5" x 11", 6" x 9", or custom keepsake formats',
    papers: '80lb–100lb archival matte art or warm cream paper with ribbon marker',
    binding: 'Smyth-sewn lay-flat hardcover, linen cloth wrap, dust jacket & foil stamping',
    image: IMAGES.storybook,
    imageAlt: 'Linen-bound Smyth-sewn hardcover storybooks with ribbon bookmarks',
  },
  {
    id: 'yearbooks',
    number: '08',
    category: 'Books & Publications',
    title: 'Yearbooks',
    shortDescription: 'School & university hardcover editions.',
    subtitle: 'Full-color school, college, and commemorative yearbooks with durable Smyth-sewn bindings and protective matte or glossy covers.',
    iconKey: 'yearbook',
    bindingType: 'Hardcover (Linen + Dust Jacket)',
    sizes: '8.5" x 11" (US Letter), 9" x 12", A4, or 8.5" x 8.5" square trim',
    papers: '80lb–100lb coated silk or gloss archival art stock for sharp portraits',
    binding: 'Case wrap hardcover, linen cloth wrap with foil stamp, or PUR paperback',
    image: IMAGES.yearbook,
    imageAlt: 'Hardcover school and university yearbook with monochrome linen and matte finish',
  },
  {
    id: 'educational-books',
    number: '09',
    category: 'Education & Worksheets',
    title: 'Educational Books',
    shortDescription: 'Durable textbooks & study workbooks.',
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
    id: 'school-worksheets',
    number: '09',
    category: 'Education & Worksheets',
    title: 'School Worksheets',
    shortDescription: 'Crisp write-friendly classroom sheets.',
    subtitle: 'Crisp classroom practice sheets, exam packets, and activity sets printed on write-friendly uncoated paper.',
    iconKey: 'worksheets',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: '8.5" x 11", A4, or custom classroom packet sizes',
    papers: '70lb–80lb bright white uncoated offset paper',
    binding: 'Loose-leaf bulk stacks, padded sets, or stapled packets',
    image: IMAGES.schoolWorksheets,
    imageAlt: 'Neatly stacked educational school practice worksheets on bright white paper',
  },
  {
    id: 'notebooks',
    number: '10',
    category: 'Notebooks, Diaries, Pens & Calendars',
    title: 'Notebooks',
    shortDescription: 'Lay-flat Wire-O, spiral & stitched.',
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
    id: 'custom-diary',
    number: '11',
    category: 'Notebooks, Diaries, Pens & Calendars',
    title: 'Custom Diary & Pen Sets',
    shortDescription: 'Hardcover planners paired with custom pens.',
    subtitle: 'Custom hardcover and linen diaries paired with optional matching branded custom pens, ribbon bookmarks, and foil covers.',
    iconKey: 'diary',
    bindingType: 'Custom Journal (Smyth-Sewn)',
    sizes: 'A5, B5, or custom planner dimensions',
    papers: '70lb–80lb fountain-pen friendly ivory or crisp white paper',
    binding: 'Smyth-sewn lay-flat hardcover with linen or matte cover and ribbon marker',
    image: IMAGES.customDiary,
    imageAlt: 'Custom linen hardcover daily diaries with woven ribbon bookmarks',
  },
  {
    id: 'custom-pen',
    number: '12',
    category: 'Notebooks, Diaries, Pens & Calendars',
    title: 'Custom Pen',
    shortDescription: 'Engraved metal & matte branded pens.',
    subtitle: 'Custom printed and laser-engraved metal or matte promotional pens tailored for corporate gifts and stationery sets.',
    iconKey: 'pens',
    bindingType: 'Custom Journal (Smyth-Sewn)',
    sizes: 'Standard executive click and twist pen barrels',
    papers: 'Anodized aluminum, matte soft-touch, and brushed steel finishes',
    binding: 'Precision pad printing or clean laser logo engraving',
    image: IMAGES.customPens,
    imageAlt: 'Matte black and brushed silver custom branded promotional pens arranged on stone',
  },
  {
    id: 'custom-calendars',
    number: '13',
    category: 'Notebooks, Diaries, Pens & Calendars',
    title: 'Custom Calendars',
    shortDescription: 'Desk tent & wall Wire-O calendars.',
    subtitle: 'Custom desk tent calendars and wall Wire-O calendars with crisp color pages and sturdy backing.',
    iconKey: 'calendars',
    bindingType: 'Spiral / Wire-O Notebook',
    sizes: 'Desk and wall formats in standard or custom layouts',
    papers: 'Heavy coated matte or silk stock with rigid stand board',
    binding: 'Twin-loop Wire-O binding with hanger or desktop stand',
    image: IMAGES.customCalendars,
    imageAlt: 'Printed modern desk and wall calendars with twin-loop binding',
  },
  {
    id: 'custom-id-cards',
    number: '14',
    category: 'Cards, Panaflex & Print Identity',
    title: 'Custom ID Cards & Ribbons',
    shortDescription: 'Laminated badges & printed lanyard ribbons.',
    subtitle: 'Durable PVC and laminated staff, student, and event ID cards paired with custom printed woven lanyard ribbons.',
    iconKey: 'idCards',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: 'Standard CR80 badge dimensions with 15mm–20mm woven lanyard ribbons',
    papers: 'Rigid PVC card stock with matte or gloss finish and satin/polyester ribbons',
    binding: 'Die-cut slot-punched cards with metal clip and custom printed ribbon',
    image: IMAGES.customIdCards,
    imageAlt: 'Custom printed corporate and school ID badges clipped to printed lanyard ribbons',
  },
  {
    id: 'custom-visiting-cards',
    number: '15',
    category: 'Cards, Panaflex & Print Identity',
    title: 'Custom Visiting Cards',
    shortDescription: 'Heavy matte & textured cotton cards.',
    subtitle: 'Heavyweight matte, textured cotton, and soft-touch laminated visiting cards with sharp typography.',
    iconKey: 'visitingCards',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: 'Standard 3.5" x 2" or custom business card formats',
    papers: 'Heavy uncoated cotton or coated cardstock with matte or soft-touch finish',
    binding: 'Precision trimmed with optional rounded corners or foil stamping',
    image: IMAGES.customVisitingCards,
    imageAlt: 'Stacked thick matte cotton custom visiting cards on a neutral stone surface',
  },
  {
    id: 'panaflex',
    number: '16',
    category: 'Cards, Panaflex & Print Identity',
    title: 'Panaflex',
    shortDescription: 'Weatherproof large-format vinyl signage.',
    subtitle: 'High-resolution Panaflex flex banners, backlit storefront signage, and outdoor event boards printed with durable UV inks.',
    iconKey: 'panaflex',
    bindingType: 'Paperback (Perfect Bound)',
    sizes: 'Custom widths and lengths for indoor and outdoor signage',
    papers: 'Heavyweight frontlit and backlit PVC Panaflex flex media',
    binding: 'Reinforced welded hems, metal eyelets, or roll delivery',
    image: IMAGES.panaflex,
    imageAlt: 'Freshly printed large-format Panaflex vinyl banners in a print studio',
  },
];

export const OUR_WORKS: WorkItem[] = [
  {
    id: 'work-collection',
    title: 'Hardcover, Paperback & Linen Editions',
    category: 'Books & Publications',
    description: 'Finished print batches inspected for ink balance, square trim, and cover finish consistency.',
    image: IMAGES.hero,
    imageAlt: 'Finished hardcover books, paperbacks, and custom notebooks on a studio workbench',
  },
  {
    id: 'work-paperback',
    title: 'Matte Trade Paperbacks',
    category: 'Books & Publications',
    description: 'Uncoated cream interior sheets with sharp spine lettering and scuff-resistant matte lamination.',
    image: IMAGES.paperback,
    imageAlt: 'Matte trade paperback books stacked neatly with clean spine edges',
  },
  {
    id: 'work-hardcover',
    title: 'Smyth-Sewn Cloth Hardcovers',
    category: 'Books & Publications',
    description: 'Foil-stamped spines and sewn signatures built to open flat and last on any bookshelf.',
    image: IMAGES.hardcover,
    imageAlt: 'Cloth-bound hardcover books with foil-stamped spines',
  },
  {
    id: 'work-childrens',
    title: "Illustrated Children's Editions",
    category: 'Books & Publications',
    description: 'Full-color spreads on heavy coated art stock with durable casewrap bindings.',
    image: IMAGES.childrensBooks,
    imageAlt: "Illustrated hardcover children's picture books stacked neatly with one open flat",
  },
  {
    id: 'work-storybook',
    title: 'Keepsake Linen Storybooks',
    category: 'Books & Publications',
    description: 'Archival matte interior paper paired with cloth wraps and woven ribbon bookmarks.',
    image: IMAGES.storybook,
    imageAlt: 'Linen-bound Smyth-sewn hardcover storybooks with ribbon bookmarks',
  },
  {
    id: 'work-magazines',
    title: 'Editorial Magazines & Zines',
    category: 'Books & Publications',
    description: 'Silk and coated stock issues featuring clean square spines and accurate color reproduction.',
    image: IMAGES.magazines,
    imageAlt: 'Minimalist printed editorial magazines arranged cleanly on a studio surface',
  },
  {
    id: 'work-comics',
    title: 'Graphic Novels & Comic Volumes',
    category: 'Books & Publications',
    description: 'Deep black ink density and vivid panel color across trade editions and single issues.',
    image: IMAGES.comicBooks,
    imageAlt: 'Printed graphic novels and comic books arranged cleanly on a studio table',
  },
  {
    id: 'work-booklets',
    title: 'Multi-Page Catalogs & Booklets',
    category: 'Books & Publications',
    description: 'Saddle-stitched and square-spine booklets tailored for lookbooks, catalogs, and guides.',
    image: IMAGES.booklets,
    imageAlt: 'Custom printed multi-page booklets fanned neatly on a neutral surface',
  },
  {
    id: 'work-coloring',
    title: 'Bleed-Resistant Coloring Books',
    category: 'Books & Publications',
    description: 'Crisp black line illustrations printed on thick uncoated offset pages.',
    image: IMAGES.coloringBooks,
    imageAlt: 'Open coloring book showing crisp black line-art illustrations on thick white paper',
  },
  {
    id: 'work-yearbooks',
    title: 'School & University Yearbooks',
    category: 'Books & Publications',
    description: 'Archival silk and gloss portrait spreads bound in sturdy case-wrap and linen hardcovers.',
    image: IMAGES.yearbook,
    imageAlt: 'Hardcover school and university yearbook with monochrome linen and matte finish',
  },
  {
    id: 'work-educational',
    title: 'Textbooks & Study Workbooks',
    category: 'Education & Worksheets',
    description: 'High-opacity uncoated pages built for daily reading, notes, and classroom wear.',
    image: IMAGES.educationalBooks,
    imageAlt: 'Stack of printed educational textbooks and study workbooks with crisp spines',
  },
  {
    id: 'work-worksheets',
    title: 'Printed School Worksheets',
    category: 'Education & Worksheets',
    description: 'Bulk practice packets and classroom exercise sets printed clearly on bright white paper.',
    image: IMAGES.schoolWorksheets,
    imageAlt: 'Neatly stacked educational school practice worksheets on bright white paper',
  },
  {
    id: 'work-notebooks',
    title: 'Lay-Flat Wire-O Notebooks',
    category: 'Notebooks, Diaries, Pens & Calendars',
    description: 'Rigid protective covers with twin-loop wire binding and smooth ruled or dot-grid pages.',
    image: IMAGES.notebooks,
    imageAlt: 'Custom Wire-O notebooks opened flat showing dotted and lined pages',
  },
  {
    id: 'work-diary',
    title: 'Smyth-Sewn Custom Diaries',
    category: 'Notebooks, Diaries, Pens & Calendars',
    description: 'Linen hardcover daily planners with ribbon bookmarks and crisp dated layouts.',
    image: IMAGES.customDiary,
    imageAlt: 'Custom linen hardcover daily diaries with woven ribbon bookmarks',
  },
  {
    id: 'work-pens',
    title: 'Branded Custom Pens',
    category: 'Notebooks, Diaries, Pens & Calendars',
    description: 'Laser-engraved metal and matte promotional pens matched to custom diary and notebook runs.',
    image: IMAGES.customPens,
    imageAlt: 'Matte black and brushed silver custom branded promotional pens arranged on stone',
  },
  {
    id: 'work-journals',
    title: 'Elastic-Closure Linen Planners',
    category: 'Notebooks, Diaries, Pens & Calendars',
    description: 'Custom-dyed elastic bands, rounded corners, and lay-flat stitched binding.',
    image: IMAGES.journals,
    imageAlt: 'Linen custom planners with elastic closures and ribbon bookmarks',
  },
  {
    id: 'work-calendars',
    title: 'Custom Desk & Wall Calendars',
    category: 'Notebooks, Diaries, Pens & Calendars',
    description: 'Sturdy tent-stand desk calendars and twin-loop wall calendars with clean grid typography.',
    image: IMAGES.customCalendars,
    imageAlt: 'Printed modern desk and wall calendars with twin-loop binding',
  },
  {
    id: 'work-id-cards',
    title: 'Custom ID Cards & Lanyard Ribbons',
    category: 'Cards, Panaflex & Print Identity',
    description: 'Rigid laminated PVC badges clipped to custom printed woven staff and student lanyard ribbons.',
    image: IMAGES.customIdCards,
    imageAlt: 'Custom printed corporate and school ID badges clipped to printed lanyard ribbons',
  },
  {
    id: 'work-visiting-cards',
    title: 'Matte Cotton Visiting Cards',
    category: 'Cards, Panaflex & Print Identity',
    description: 'Heavyweight uncoated and soft-touch laminated cards with crisp trim precision.',
    image: IMAGES.customVisitingCards,
    imageAlt: 'Stacked thick matte cotton custom visiting cards on a neutral stone surface',
  },
  {
    id: 'work-panaflex',
    title: 'Large-Format Panaflex Signage',
    category: 'Cards, Panaflex & Print Identity',
    description: 'Weather-resistant frontlit and backlit vinyl Panaflex banners printed with crisp outdoor clarity.',
    image: IMAGES.panaflex,
    imageAlt: 'Freshly printed large-format Panaflex vinyl banners in a print studio',
  },
  {
    id: 'work-workshop',
    title: 'Press & Prepress Batch Inspection',
    category: 'Press & Inspection',
    description: 'Press-side inspection for color balance, ink registration, and binding strength across runs.',
    image: IMAGES.workshop,
    imageAlt: 'Print specialists inspecting freshly printed color sheets at the inspection table',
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
      'Yes, we ship printed orders in bulk worldwide. Finished orders are packed in moisture-protected, double-walled export cartons with corner protection and dispatched door-to-door through reliable international courier partners with live tracking.',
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
