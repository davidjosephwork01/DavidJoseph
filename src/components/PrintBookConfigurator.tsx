import { useState } from 'react';
import { ArrowRight, ChevronDown, Info, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from './SafeImage';

export type BookConfiguratorVariant =
  | 'print-book'
  | 'photo-book'
  | 'comic-book'
  | 'magazine'
  | 'yearbook';

interface PrintBookConfiguratorProps {
  productType?: BookConfiguratorVariant;
  onContactClick: () => void;
}

const STANDARD_BOOK_SIZES = [
  { id: 'pocket', label: 'Pocket Book', dimensions: '4.25 × 6.875 in / 108 × 175 mm' },
  { id: 'novella', label: 'Novella', dimensions: '5 × 8 in / 127 × 203 mm' },
  { id: 'digest', label: 'Digest', dimensions: '5.5 × 8.5 in / 140 × 216 mm' },
  { id: 'a5', label: 'A5', dimensions: '5.83 × 8.27 in / 148 × 210 mm' },
  { id: 'us-trade', label: 'US Trade', dimensions: '6 × 9 in / 152 × 229 mm' },
  { id: 'royal', label: 'Royal', dimensions: '6.14 × 9.21 in / 156 × 234 mm' },
  { id: 'executive', label: 'Executive', dimensions: '7 × 10 in / 178 × 254 mm' },
  { id: 'crown-quarto', label: 'Crown Quarto', dimensions: '7.44 × 9.68 in / 189 × 246 mm' },
  { id: 'small-square', label: 'Small Square', dimensions: '7.5 × 7.5 in / 190 × 190 mm' },
  { id: 'a4', label: 'A4', dimensions: '8.27 × 11.69 in / 210 × 297 mm' },
  { id: 'square', label: 'Square', dimensions: '8.5 × 8.5 in / 216 × 216 mm' },
  { id: 'us-letter', label: 'US Letter', dimensions: '8.5 × 11 in / 216 × 279 mm' },
  { id: 'small-landscape', label: 'Small Landscape', dimensions: '9 × 7 in / 229 × 178 mm' },
  { id: 'us-letter-landscape', label: 'US Letter Landscape', dimensions: '11 × 8.5 in / 279 × 216 mm' },
  { id: 'a4-landscape', label: 'A4 Landscape', dimensions: '11.69 × 8.27 in / 297 × 210 mm' },
] as const;

const PRINT_BOOK_SIZES = [
  ...STANDARD_BOOK_SIZES,
  { id: 'custom', label: 'Custom Trim Size', dimensions: 'Tailored dimensions on request' },
] as const;

const PHOTO_BOOK_SIZES = STANDARD_BOOK_SIZES;

const COMIC_BOOK_SIZES = [
  { id: 'comic-standard', label: 'Comic Book', dimensions: '6.625 × 10.25 in / 168 × 260 mm' },
] as const;

const MAGAZINE_SIZES = [
  { id: 'us-letter', label: 'US Letter', dimensions: '8.5 × 11 in / 216 × 279 mm' },
  { id: 'a4', label: 'A4', dimensions: '8.27 × 11.69 in / 210 × 297 mm' },
  { id: 'executive', label: 'Executive', dimensions: '7 × 10 in / 178 × 254 mm' },
  { id: 'digest', label: 'Digest', dimensions: '5.5 × 8.5 in / 140 × 216 mm' },
  { id: 'custom-magazine', label: 'Custom Magazine Trim', dimensions: 'Tailored dimensions on request' },
] as const;

const YEARBOOK_SIZES = [
  { id: 'us-letter', label: 'US Letter', dimensions: '8.5 × 11 in / 216 × 279 mm' },
  { id: 'large-portrait', label: 'Large Portrait', dimensions: '9 × 12 in / 229 × 305 mm' },
  { id: 'a4', label: 'A4', dimensions: '8.27 × 11.69 in / 210 × 297 mm' },
  { id: 'square', label: 'Square', dimensions: '8.5 × 8.5 in / 216 × 216 mm' },
  { id: 'custom-yearbook', label: 'Custom Yearbook Trim', dimensions: 'Tailored dimensions on request' },
] as const;

const PAPERBACK_BINDINGS = [
  {
    id: 'perfect-bound',
    label: 'Perfect Bound',
    description: 'Clean square PUR glued spine built for trade paperbacks and catalogs.',
  },
  {
    id: 'spiral-bound',
    label: 'Spiral Bound',
    description: 'Lay-flat black spiral coil binding ideal for workbooks, guides, and manuals.',
  },
  {
    id: 'saddle-stitch',
    label: 'Saddle Stitch',
    description: 'Folded and stapled spine suited for slim booklets, comics, and zines.',
  },
] as const;

const HARDCOVER_BINDINGS = [
  {
    id: 'case-wrap',
    label: 'Case Wrap',
    description: 'Printed artwork wrapped directly onto rigid archival cover boards.',
  },
  {
    id: 'linen-wrap',
    label: 'Linen Wrap',
    description: 'Smyth-sewn interior wrapped in textured cloth with optional foil stamp.',
  },
] as const;

const ALL_BINDINGS = [...PAPERBACK_BINDINGS, ...HARDCOVER_BINDINGS];

const INTERIOR_COLORS = [
  { id: 'std-bw', label: 'Standard B&W', note: 'Crisp black ink for novels & text' },
  { id: 'prem-bw', label: 'Premium B&W', note: 'High-density blacks for photography' },
  { id: 'std-color', label: 'Standard Color', note: 'Balanced CMYK for charts & graphics' },
  { id: 'prem-color', label: 'Premium Color', note: 'Rich saturated CMYK for illustrations' },
] as const;

const PAPER_TYPES = [
  { id: '60-cream', label: '60# Uncoated Cream', short: 'Cream uncoated text stock' },
  { id: '60-white', label: '60# Uncoated White', short: 'Bright white uncoated stock' },
  { id: '70-coated', label: '70# Coated', short: 'Medium-weight coated comic art paper' },
  { id: '80-coated', label: '80# Coated', short: 'Smooth coated art paper' },
] as const;

const COVER_FINISHES = [
  { id: 'glossy', label: 'Glossy', note: 'Reflective protective shine' },
  { id: 'matte', label: 'Matte', note: 'Smooth low-glare soft finish' },
] as const;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function BindingThumbnail({ id }: { id: string }) {
  if (id === 'perfect-bound') {
    return (
      <SafeImage
        src="/assets/aistudio/Dark_Grey_Perfect-Bound_Book_Corner_d73ae3fc.webp"
        alt="Dark grey perfect bound book spine corner"
        fallbackTitle="Perfect Bound"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'spiral-bound') {
    return (
      <SafeImage
        src="/assets/aistudio/Black_Spiral_Binding_on_White_Pages_7aab3ca3.webp"
        alt="Black spiral binding on white pages"
        fallbackTitle="Spiral Bound"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'saddle-stitch') {
    return (
      <SafeImage
        src="/assets/aistudio/Dark_Gray_Stapled_Notebook_Close-Up_0eb530b0.webp"
        alt="Dark grey saddle stitched folded spine with staples"
        fallbackTitle="Saddle Stitch"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'case-wrap') {
    return (
      <SafeImage
        src="/assets/aistudio/Charcoal_Hardcover_Book_Corner_9d2b2da8.webp"
        alt="Charcoal case wrap hardcover book spine and board corner"
        fallbackTitle="Case Wrap"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'linen-wrap') {
    return (
      <SafeImage
        src="/assets/aistudio/Hardcover_Book_Corner_in_Charcoal_and_Grey_dc92e209.webp"
        alt="Textured charcoal and grey linen wrap hardcover book corner"
        fallbackTitle="Linen Wrap"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  return null;
}

function InteriorThumbnail({ id }: { id: string }) {
  if (id === 'std-bw') {
    return (
      <SafeImage
        src="/assets/aistudio/Professional_Document_Page_Close-Up_8f5cd5c5.webp"
        alt="Standard black and white printed text page close-up"
        fallbackTitle="Standard B&W"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === 'std-color') {
    return (
      <SafeImage
        src="/assets/aistudio/Communication_Skills_Workbook_Page__1__02b655c6.webp"
        alt="Standard color printed workbook page"
        fallbackTitle="Standard Color"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }

  if (id === 'prem-bw') {
    return (
      <SafeImage
        src="/assets/aistudio/Monochrome_Waterfront_Reflections_4b9edad7.webp"
        alt="Premium black and white photographic interior page"
        fallbackTitle="Premium B&W"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <SafeImage
      src="/assets/aistudio/Vibrant_Waterfront_Village_Reflection_83ab853f.webp"
      alt="Premium color photographic interior page"
      fallbackTitle="Premium Color"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

function PaperThumbnail({ id }: { id: string }) {
  if (id === '60-cream') {
    return (
      <SafeImage
        src="/assets/aistudio/Curved_Ivory_Notebook_Edge_0ee5799a.webp"
        alt="60# uncoated cream ivory book paper edge close-up"
        fallbackTitle="60# Uncoated Cream"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }
  if (id === '60-white') {
    return (
      <SafeImage
        src="/assets/aistudio/Curved_Edge_White_Paper_Stack_0541cced.webp"
        alt="60# uncoated white paper stack close-up"
        fallbackTitle="60# Uncoated White"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <SafeImage
      src="/assets/aistudio/Minimalist_White_Paper_Stack_Close-Up_1045b5eb.webp"
      alt="Coated white book paper stack close-up"
      fallbackTitle={id === '70-coated' ? '70# Coated' : '80# Coated'}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

function FinishThumbnail({ id }: { id: string }) {
  if (id === 'glossy') {
    return (
      <SafeImage
        src="/assets/aistudio/Glossy_Black_Book_Mockup_with_Gold_Typography_2b154892.webp"
        alt="Glossy hardcover book mockup with reflective sheen"
        fallbackTitle="Glossy"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <SafeImage
      src="/assets/aistudio/Matte_Black_Yellow_Images_Book_Mockup_3bf57769.webp"
      alt="Matte black hardcover book mockup with smooth non-reflective finish"
      fallbackTitle="Matte"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );
}

export function PrintBookConfigurator({
  productType = 'print-book',
  onContactClick,
}: PrintBookConfiguratorProps) {
  const isPhotoBook = productType === 'photo-book';
  const isComicBook = productType === 'comic-book';
  const isMagazine = productType === 'magazine';
  const isYearbook = productType === 'yearbook';
  const hasSeparateCoverCount = isComicBook || isMagazine;
  const productTitle = isPhotoBook
    ? 'Photo Book'
    : isComicBook
      ? 'Comic Book'
      : isMagazine
        ? 'Magazine'
        : isYearbook
          ? 'Yearbook'
          : 'Print Book';
  const bookSizes = isPhotoBook
    ? PHOTO_BOOK_SIZES
    : isComicBook
      ? COMIC_BOOK_SIZES
      : isMagazine
        ? MAGAZINE_SIZES
        : isYearbook
          ? YEARBOOK_SIZES
          : PRINT_BOOK_SIZES;
  const minPages = isPhotoBook ? 24 : hasSeparateCoverCount || isYearbook ? 4 : 2;
  const maxPages = isPhotoBook ? 240 : 800;

  const availablePaperbackBindings = isPhotoBook
    ? PAPERBACK_BINDINGS.filter((b) => b.id === 'perfect-bound')
    : hasSeparateCoverCount || isYearbook
      ? PAPERBACK_BINDINGS.filter((b) => b.id === 'perfect-bound' || b.id === 'saddle-stitch')
      : PAPERBACK_BINDINGS;
  const availableHardcoverBindings = hasSeparateCoverCount ? [] : HARDCOVER_BINDINGS;
  const availableBindings = [...availablePaperbackBindings, ...availableHardcoverBindings];
  const availableInteriors =
    isPhotoBook || hasSeparateCoverCount
      ? INTERIOR_COLORS.filter((c) => c.id === 'prem-bw' || c.id === 'prem-color')
      : INTERIOR_COLORS;
  const availablePapers =
    isPhotoBook || isYearbook
      ? PAPER_TYPES.filter((p) => p.id === '80-coated')
      : hasSeparateCoverCount
        ? PAPER_TYPES.filter((p) => p.id === '70-coated')
        : PAPER_TYPES.filter((p) => p.id !== '70-coated');

  const initialSizeId =
    isPhotoBook || isMagazine || isYearbook ? '' : isComicBook ? 'comic-standard' : 'pocket';
  const [bookSizeId, setBookSizeId] = useState<string>(initialSizeId);
  const [pageCount, setPageCount] = useState<string>('');
  const [bindingId, setBindingId] = useState<string>('');
  const [interiorId, setInteriorId] = useState<string>('');
  const [paperId, setPaperId] = useState<string>('');
  const [finishId, setFinishId] = useState<string>('');
  const [openHelp, setOpenHelp] = useState<string | null>(null);
  const [openEstimate, setOpenEstimate] = useState<string | null>(null);

  const selectedSize = bookSizes.find((s) => s.id === bookSizeId);
  const selectedBinding = availableBindings.find((b) => b.id === bindingId);
  const selectedInterior = availableInteriors.find((c) => c.id === interiorId);
  const selectedPaper = availablePapers.find((p) => p.id === paperId);
  const selectedFinish = COVER_FINISHES.find((f) => f.id === finishId);

  const parsedPages = Number(pageCount);
  const hasValidPages =
    pageCount.trim() !== '' &&
    Number.isInteger(parsedPages) &&
    parsedPages >= minPages &&
    parsedPages <= maxPages;

  const isComplete = Boolean(
    selectedSize && hasValidPages && selectedBinding && selectedInterior && selectedPaper && selectedFinish
  );

  const toggleHelp = (key: string) => {
    setOpenHelp((prev) => (prev === key ? null : key));
  };

  const resetAll = () => {
    setBookSizeId(initialSizeId);
    setPageCount('');
    setBindingId('');
    setInteriorId('');
    setPaperId('');
    setFinishId('');
    setOpenHelp(null);
  };

  return (
    <div className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E5E5E5]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Step-by-Step Book Options */}
        <div className="lg:col-span-7 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
            {productTitle}
          </h2>

          {/* 1. Book Size & Page Count */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A] mb-4">
              Book Size &amp; Page Count
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
              <div className="sm:col-span-8">
                <label htmlFor="book-size-select" className="sr-only">
                  Book Size
                </label>
                <div className="relative">
                  <select
                    id="book-size-select"
                    value={bookSizeId}
                    disabled={isComicBook}
                    onChange={(e) => setBookSizeId(e.target.value)}
                    className={`w-full h-11 pl-3.5 pr-10 bg-white border border-[#0A0A0A]/25 focus:border-[#0A0A0A] rounded-[10px] text-sm appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/15 disabled:bg-[#FAFAFA] disabled:text-[#737373] disabled:border-[#E5E5E5] disabled:cursor-default ${
                      bookSizeId === '' ? 'text-[#737373]' : 'text-[#0A0A0A]'
                    }`}
                  >
                    {(isPhotoBook || isMagazine || isYearbook) && (
                      <option value="">Select Book Size</option>
                    )}
                    {bookSizes.map((size) => (
                      <option key={size.id} value={size.id}>
                        {size.label} ({size.dimensions})
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className={`w-4 h-4 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${
                      isComicBook ? 'text-[#A3A3A3]' : 'text-[#0A0A0A]'
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="page-count-input" className="sr-only">
                  Page Count
                </label>
                <input
                  id="page-count-input"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={4}
                  aria-valuemin={minPages}
                  aria-valuemax={maxPages}
                  placeholder="Page Count"
                  value={pageCount}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 4);
                    setPageCount(digitsOnly);
                  }}
                  className="w-full h-11 px-3.5 bg-white border border-[#0A0A0A]/25 focus:border-[#0A0A0A] rounded-[10px] text-sm text-[#0A0A0A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/15"
                />
                <div className="mt-1.5 flex justify-end">
                  <span
                    className={`text-[11px] font-medium uppercase tracking-[0.06em] tabular-nums ${
                      pageCount !== '' && !hasValidPages ? 'text-[#0A0A0A] font-semibold' : 'text-[#737373]'
                    }`}
                  >
                    {bookSizeId === '' ? 'MIN-MAX: -' : `MIN-MAX: ${minPages}-${maxPages}`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Binding Type */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Binding Type
              </h3>
              <button
                type="button"
                onClick={() => toggleHelp('binding')}
                className="text-xs font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0A0A0A]/40 hover:decoration-[#0A0A0A] cursor-pointer"
              >
                More about binding types
              </button>
            </div>

            <AnimatePresence initial={false}>
              {openHelp === 'binding' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mb-4 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[12px] p-4 text-xs text-[#525252] space-y-1.5">
                    {availableBindings.map((b) => (
                      <p key={b.id}>
                        <strong className="text-[#0A0A0A]">{b.label}:</strong> {b.description}
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373] mb-2.5">
                  Paperback Options
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {availablePaperbackBindings.map((option) => {
                    const isSelected = bindingId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setBindingId(option.id)}
                        aria-pressed={isSelected}
                        className={`group p-0 rounded-none overflow-hidden text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                          isSelected
                            ? 'bg-white border border-[#0A0A0A] shadow-[inset_0_0_0_1px_#0A0A0A]'
                            : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                        }`}
                      >
                        <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#F5F5F5]">
                          <BindingThumbnail id={option.id} />
                        </div>
                        <span
                          className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                            isSelected ? 'font-semibold text-[#0A0A0A]' : 'font-medium text-[#525252]'
                          }`}
                        >
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {availableHardcoverBindings.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373] mb-2.5">
                    Hardcover Options
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {availableHardcoverBindings.map((option) => {
                      const isSelected = bindingId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setBindingId(option.id)}
                          aria-pressed={isSelected}
                          className={`group p-0 rounded-none overflow-hidden text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                            isSelected
                              ? 'bg-white border border-[#0A0A0A] shadow-[inset_0_0_0_1px_#0A0A0A]'
                              : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#F5F5F5]">
                            <BindingThumbnail id={option.id} />
                          </div>
                          <span
                            className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                              isSelected ? 'font-semibold text-[#0A0A0A]' : 'font-medium text-[#525252]'
                            }`}
                          >
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3. Interior Color */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Interior Color
              </h3>
              <button
                type="button"
                onClick={() => toggleHelp('interior')}
                className="text-xs font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0A0A0A]/40 hover:decoration-[#0A0A0A] cursor-pointer"
              >
                More about interior colors
              </button>
            </div>

            <AnimatePresence initial={false}>
              {openHelp === 'interior' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mb-4 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[12px] p-4 text-xs text-[#525252] space-y-1.5">
                    {availableInteriors.map((c) => (
                      <p key={c.id}>
                        <strong className="text-[#0A0A0A]">{c.label}:</strong> {c.note}.
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {availableInteriors.map((option) => {
                const isSelected = interiorId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setInteriorId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'bg-white border border-[#0A0A0A] shadow-[inset_0_0_0_1px_#0A0A0A]'
                        : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#F5F5F5]">
                      <InteriorThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#0A0A0A]' : 'font-medium text-[#525252]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Paper Type */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Paper Type
              </h3>
              <button
                type="button"
                onClick={() => toggleHelp('paper')}
                className="text-xs font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0A0A0A]/40 hover:decoration-[#0A0A0A] cursor-pointer"
              >
                More about paper types
              </button>
            </div>

            <AnimatePresence initial={false}>
              {openHelp === 'paper' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mb-4 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[12px] p-4 text-xs text-[#525252] space-y-1.5">
                    {availablePapers.map((p) => (
                      <p key={p.id}>
                        <strong className="text-[#0A0A0A]">{p.label}:</strong> {p.short}.
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {availablePapers.map((option) => {
                const isSelected = paperId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPaperId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'bg-white border border-[#0A0A0A] shadow-[inset_0_0_0_1px_#0A0A0A]'
                        : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#F0F0F0]">
                      <PaperThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#0A0A0A]' : 'font-medium text-[#525252]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Cover Finish */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Cover Finish
              </h3>
              <button
                type="button"
                onClick={() => toggleHelp('finish')}
                className="text-xs font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0A0A0A]/40 hover:decoration-[#0A0A0A] cursor-pointer"
              >
                More about cover finishes
              </button>
            </div>

            <AnimatePresence initial={false}>
              {openHelp === 'finish' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mb-4 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[12px] p-4 text-xs text-[#525252] space-y-1.5">
                    {COVER_FINISHES.map((f) => (
                      <p key={f.id}>
                        <strong className="text-[#0A0A0A]">{f.label}:</strong> {f.note}.
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {COVER_FINISHES.map((option) => {
                const isSelected = finishId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFinishId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'bg-white border border-[#0A0A0A] shadow-[inset_0_0_0_1px_#0A0A0A]'
                        : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#F5F5F5]">
                      <FinishThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#0A0A0A]' : 'font-medium text-[#525252]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collapsible Estimate Rows */}
          <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenEstimate((prev) => (prev === 'bulk' ? null : 'bulk'))
                }
                aria-expanded={openEstimate === 'bulk'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#525252] hover:text-[#0A0A0A] transition-colors cursor-pointer"
              >
                <span>Bulk Order &amp; Production Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'bulk' ? 'rotate-180 text-[#0A0A0A]' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <AnimatePresence initial={false}>
                {openEstimate === 'bulk' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-[#737373] leading-relaxed">
                      Instant unit pricing tiers are coming soon. Share your print quantity and selected specs via our Contact form for an exact itemized bulk quote.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenEstimate((prev) => (prev === 'shipping' ? null : 'shipping'))
                }
                aria-expanded={openEstimate === 'shipping'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#525252] hover:text-[#0A0A0A] transition-colors cursor-pointer"
              >
                <span>Quantity &amp; Shipping Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'shipping' ? 'rotate-180 text-[#0A0A0A]' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <AnimatePresence initial={false}>
                {openEstimate === 'shipping' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-[#737373] leading-relaxed">
                      Orders pack in moisture-protected double-walled export cartons with tracked door-to-door worldwide courier delivery included in your quote.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Live Preview & Configuration Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-[max(5.5rem,calc(50vh-17rem))]">
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-none overflow-hidden">
            {/* 3D Book Preview Viewport */}
            <div className="relative aspect-[16/10] w-full rounded-none overflow-hidden bg-[#ECECEC] border-b border-[#E5E5E5] flex items-center justify-center">
              <svg viewBox="0 0 220 140" className="w-56 h-36" aria-hidden="true">
                <polygon
                  points="86,18 148,26 148,116 86,106"
                  fill={selectedFinish?.id === 'glossy' ? '#262626' : '#404040'}
                  stroke="#0A0A0A"
                  strokeWidth="1.5"
                />
                <polygon
                  points="86,18 96,15 156,23 148,26"
                  fill={selectedPaper?.id === '60-cream' ? '#F3EFE6' : '#FFFFFF'}
                  stroke="#0A0A0A"
                  strokeWidth="1.2"
                />
                <polygon
                  points="148,26 156,23 156,112 148,116"
                  fill={selectedPaper?.id === '60-cream' ? '#E7E0D3' : '#E5E5E5'}
                  stroke="#0A0A0A"
                  strokeWidth="1.2"
                />
                {selectedBinding?.id === 'spiral-bound' &&
                  [0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <circle
                      key={i}
                      cx="86"
                      cy={26 + i * 12}
                      r="3"
                      fill="none"
                      stroke="#0A0A0A"
                      strokeWidth="1.4"
                    />
                  ))}
              </svg>
            </div>

            <div className="p-5 sm:p-6">
              {/* Prepress Eligibility Note */}
              <div className="flex items-start gap-3">
                <Info className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div className="text-xs">
                  <span className="font-semibold text-[#0A0A0A] block">
                    Print Specification Summary
                  </span>
                  <span className="text-[#737373]">
                    {isComplete
                      ? 'All print specifications selected for your bulk quote.'
                      : 'Select all options to review your full configuration.'}
                  </span>
                </div>
              </div>

              {/* Specs Grid */}
            <div className="mt-5 pt-5 border-t border-[#E5E5E5] grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Book Size
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A]">
                  {selectedSize?.label ?? '—'}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  {hasSeparateCoverCount ? 'Interior Page Count' : 'Page Count'}
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A] tabular-nums">
                  {hasValidPages ? `${parsedPages} pages` : '—'}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Binding Type
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A]">
                  {selectedBinding?.label ?? '—'}
                </div>
              </div>

              {hasSeparateCoverCount ? (
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                    Cover Page Count
                  </div>
                  <div className="mt-0.5 font-semibold text-[#0A0A0A]">1 or 2</div>
                </div>
              ) : (
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                    Interior Color
                  </div>
                  <div className="mt-0.5 font-semibold text-[#0A0A0A]">
                    {selectedInterior?.label ?? '—'}
                  </div>
                </div>
              )}

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Paper Type
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A]">
                  {selectedPaper?.label ?? '—'}
                </div>
              </div>

              {hasSeparateCoverCount ? (
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                    Interior Color
                  </div>
                  <div className="mt-0.5 font-semibold text-[#0A0A0A]">
                    {selectedInterior?.label ?? '—'}
                  </div>
                </div>
              ) : null}

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
                  Cover Finish
                </div>
                <div className="mt-0.5 font-semibold text-[#0A0A0A]">
                  {selectedFinish?.label ?? '—'}
                </div>
              </div>
            </div>

            {/* Reset & Specs Actions */}
            <div className="mt-5 pt-5 border-t border-[#E5E5E5] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-4 text-xs font-medium text-[#0A0A0A] bg-white hover:bg-[#F5F5F5] border border-[#E5E5E5] rounded-full transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Reset Options</span>
              </button>
              <span className="text-xs font-medium text-[#737373]">
                Free File Check
              </span>
            </div>

            {/* Coming Soon Price + Primary CTA */}
            <div className="mt-5 pt-5 border-t border-[#E5E5E5]">
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <span className="text-xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                  Coming Soon
                </span>
                <span className="text-xs text-[#737373]">per {productTitle}</span>
              </div>

              <button
                type="button"
                onClick={onContactClick}
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors cursor-pointer"
              >
                <span>Request {productTitle} Quote</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
