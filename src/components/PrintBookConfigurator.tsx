import { useState } from 'react';
import { ArrowRight, ChevronDown, Info, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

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

const PRINT_BOOK_SIZES = [
  { id: 'pocket', label: 'Pocket Book', dimensions: '4.25 × 6.875 in / 108 × 175 mm' },
  { id: 'digest', label: 'Digest', dimensions: '5.5 × 8.5 in / 140 × 216 mm' },
  { id: 'us-trade', label: 'US Trade', dimensions: '6 × 9 in / 152 × 229 mm' },
  { id: 'us-letter', label: 'US Letter', dimensions: '8.5 × 11 in / 216 × 279 mm' },
  { id: 'square', label: 'Square', dimensions: '8.5 × 8.5 in / 216 × 216 mm' },
  { id: 'custom', label: 'Custom Trim Size', dimensions: 'Tailored dimensions on request' },
] as const;

const PHOTO_BOOK_SIZES = [
  { id: 'small-square', label: 'Small Square', dimensions: '7.5 × 7.5 in / 191 × 191 mm' },
  { id: 'square', label: 'Square', dimensions: '8.5 × 8.5 in / 216 × 216 mm' },
  { id: 'small-landscape', label: 'Small Landscape', dimensions: '9 × 7 in / 229 × 178 mm' },
  { id: 'us-letter', label: 'US Letter', dimensions: '8.5 × 11 in / 216 × 279 mm' },
  { id: 'us-letter-landscape', label: 'US Letter Landscape', dimensions: '11 × 8.5 in / 279 × 216 mm' },
  { id: 'a4', label: 'A4 Portrait', dimensions: '8.27 × 11.69 in / 210 × 297 mm' },
] as const;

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
    id: 'coil-bound',
    label: 'Coil Bound',
    description: 'Lay-flat twin-loop wire or spiral coil ideal for workbooks and manuals.',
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
  if (id === 'coil-bound') {
    return (
      <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
        <rect width="120" height="72" fill="#F5F5F5" />
        <polygon points="22,22 96,12 104,48 30,58" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
        <polygon points="30,58 104,48 102,56 28,66" fill="#E5E5E5" stroke="#0A0A0A" strokeWidth="1.2" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M ${24 + i * 11} 18 C ${20 + i * 11} 10, ${28 + i * 11} 10, ${27 + i * 11} 23`}
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );
  }
  if (id === 'saddle-stitch') {
    return (
      <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
        <rect width="120" height="72" fill="#F5F5F5" />
        <path d="M 22 46 Q 60 32 98 46 L 102 52 Q 60 40 18 52 Z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
        <path d="M 26 20 Q 60 10 94 20 L 98 46 Q 60 32 22 46 Z" fill="#E5E5E5" stroke="#0A0A0A" strokeWidth="1.2" />
        <line x1="60" y1="22" x2="60" y2="28" stroke="#0A0A0A" strokeWidth="1.6" />
        <line x1="60" y1="36" x2="60" y2="42" stroke="#0A0A0A" strokeWidth="1.6" />
      </svg>
    );
  }
  if (id === 'case-wrap' || id === 'linen-wrap') {
    return (
      <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
        <rect width="120" height="72" fill="#F5F5F5" />
        <polygon points="20,24 92,14 102,42 30,52" fill={id === 'linen-wrap' ? '#262626' : '#E5E5E5'} stroke="#0A0A0A" strokeWidth="1.2" />
        <polygon points="30,52 102,42 100,56 28,66" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
        <path d="M 20 24 C 15 36, 16 54, 28 66" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
        <line x1="33" y1="57" x2="98" y2="48" stroke="#D4D4D4" strokeWidth="1" />
        <line x1="32" y1="61" x2="98" y2="52" stroke="#D4D4D4" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
      <rect width="120" height="72" fill="#F5F5F5" />
      <polygon points="20,24 94,14 104,44 30,54" fill="#E5E5E5" stroke="#0A0A0A" strokeWidth="1.2" />
      <polygon points="30,54 104,44 102,58 28,68" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
      <polygon points="20,24 30,54 28,68 18,38" fill="#0A0A0A" />
      <line x1="33" y1="60" x2="99" y2="51" stroke="#D4D4D4" strokeWidth="1" />
    </svg>
  );
}

function InteriorThumbnail({ id }: { id: string }) {
  const isColor = id === 'std-color' || id === 'prem-color';
  const isPremium = id === 'prem-bw' || id === 'prem-color';

  return (
    <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
      <rect width="120" height="72" fill="#F5F5F5" />
      <rect x="18" y="12" width="41" height="48" fill="#FFFFFF" stroke="#D4D4D4" strokeWidth="1" />
      <rect x="61" y="12" width="41" height="48" fill="#FFFFFF" stroke="#D4D4D4" strokeWidth="1" />
      <line x1="60" y1="12" x2="60" y2="60" stroke="#A3A3A3" strokeWidth="1" />
      <line x1="24" y1="20" x2="52" y2="20" stroke="#0A0A0A" strokeWidth="1.6" />
      <line x1="24" y1="26" x2="50" y2="26" stroke="#737373" strokeWidth="1.2" />
      <line x1="24" y1="31" x2="46" y2="31" stroke="#737373" strokeWidth="1.2" />
      <line x1="24" y1="36" x2="51" y2="36" stroke="#737373" strokeWidth="1.2" />
      <rect
        x="67"
        y="19"
        width="28"
        height="22"
        rx="2"
        fill={isColor ? (isPremium ? '#262626' : '#737373') : isPremium ? '#0A0A0A' : '#D4D4D4'}
      />
      {isColor && (
        <circle cx="76" cy="27" r="4" fill="#FFFFFF" fillOpacity={isPremium ? '0.9' : '0.6'} />
      )}
      <line x1="67" y1="47" x2="93" y2="47" stroke="#737373" strokeWidth="1.2" />
      <line x1="67" y1="52" x2="86" y2="52" stroke="#737373" strokeWidth="1.2" />
    </svg>
  );
}

function PaperThumbnail({ id }: { id: string }) {
  const fill = id === '60-cream' ? '#F3EFE6' : id === '80-coated' ? '#FFFFFF' : '#FAFAFA';
  return (
    <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
      <rect width="120" height="72" fill="#F0F0F0" />
      <path d="M 18 54 C 36 42, 46 24, 58 14 L 102 18 C 90 30, 80 46, 62 58 Z" fill={fill} stroke="#0A0A0A" strokeWidth="1.1" />
      <path d="M 24 56 L 62 58 L 102 22" fill="none" stroke="#D4D4D4" strokeWidth="1" />
      <path d="M 28 59 L 64 61 L 102 26" fill="none" stroke="#D4D4D4" strokeWidth="1" />
    </svg>
  );
}

function FinishThumbnail({ id }: { id: string }) {
  const isGloss = id === 'glossy';
  return (
    <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden="true">
      <rect width="120" height="72" fill="#F5F5F5" />
      <polygon points="24,18 92,10 102,48 34,56" fill={isGloss ? '#171717' : '#262626'} stroke="#0A0A0A" strokeWidth="1.2" />
      <polygon points="34,56 102,48 100,56 32,64" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.1" />
      {isGloss && (
        <polygon points="44,16 64,13 42,55 28,56" fill="#FFFFFF" fillOpacity="0.22" />
      )}
      <line x1="42" y1="28" x2="78" y2="23" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.85" />
      <line x1="44" y1="35" x2="68" y2="32" stroke="#FFFFFF" strokeWidth="1.4" strokeOpacity="0.55" />
    </svg>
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              {productTitle}
            </h2>
            <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[12px] px-4 py-3 text-xs text-[#525252] max-w-sm">
              <span className="font-semibold text-[#0A0A0A] block">Bulk Print Ready</span>
              {isPhotoBook
                ? 'Archival photographic color reproduction with free prepress bleed verification.'
                : isComicBook
                  ? 'Full-bleed sequential art registration and cover spread prepress check included.'
                  : isMagazine
                    ? 'Crisp editorial color spreads and full-bleed cover alignment checked before press.'
                    : isYearbook
                      ? 'Durable Smyth-sewn archival memory book binding and portrait color calibration included.'
                      : 'All combinations include free prepress bleed & spine check before press.'}
            </div>
          </div>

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
                  type="number"
                  min={minPages}
                  max={maxPages}
                  step={1}
                  inputMode="numeric"
                  placeholder="Page Count"
                  value={pageCount}
                  onChange={(e) => setPageCount(e.target.value)}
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
                        className={`group p-3 rounded-[12px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                          isSelected
                            ? 'bg-white border-2 border-[#0A0A0A]'
                            : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                        }`}
                      >
                        <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[#E5E5E5]/80">
                          <BindingThumbnail id={option.id} />
                        </div>
                        <span
                          className={`mt-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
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
                          className={`group p-3 rounded-[12px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                            isSelected
                              ? 'bg-white border-2 border-[#0A0A0A]'
                              : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[#E5E5E5]/80">
                            <BindingThumbnail id={option.id} />
                          </div>
                          <span
                            className={`mt-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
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
                    className={`group p-3 rounded-[12px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'bg-white border-2 border-[#0A0A0A]'
                        : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[#E5E5E5]/80">
                      <InteriorThumbnail id={option.id} />
                    </div>
                    <span
                      className={`mt-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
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
                    className={`group p-3 rounded-[12px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'bg-white border-2 border-[#0A0A0A]'
                        : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[#E5E5E5]/80">
                      <PaperThumbnail id={option.id} />
                    </div>
                    <span
                      className={`mt-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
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
                    className={`group p-3 rounded-[12px] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'bg-white border-2 border-[#0A0A0A]'
                        : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[#E5E5E5]/80">
                      <FinishThumbnail id={option.id} />
                    </div>
                    <span
                      className={`mt-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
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
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[20px] p-5 sm:p-6">
            {/* 3D Book Preview Viewport */}
            <div className="relative aspect-[16/10] w-full rounded-[14px] overflow-hidden bg-[#ECECEC] border border-[#E5E5E5] flex items-center justify-center">
              <svg viewBox="0 0 220 140" className="w-40 h-28" aria-hidden="true">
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
                {selectedBinding?.id === 'coil-bound' &&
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

              <span className="absolute inset-x-4 text-center text-xs sm:text-sm font-semibold text-[#0A0A0A] bg-white/88 backdrop-blur-sm border border-[#E5E5E5] rounded-full py-1.5 px-4 max-w-[230px] mx-auto">
                {isComplete ? 'Options Selected · Ready' : 'Select all product options'}
              </span>
            </div>

            {/* Prepress Eligibility Note */}
            <div className="mt-5 flex items-start gap-3">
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
  );
}
