import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, ChevronDown, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from './SafeImage';
import { BookPreview3D } from './BookPreview3D';
import { useMobileMiniPreviewVisibility } from '../hooks/useMobileMiniPreviewVisibility';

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

const PHOTO_BOOK_SIZES = [
  { id: 'pocket', label: 'Pocket Book', dimensions: '4.25 × 6.875 in / 108 × 175 mm' },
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
  { id: 'novella', label: 'Novella', dimensions: '5 × 8 in / 127 × 203 mm' },
] as const;

const COMIC_BOOK_SIZES = [
  { id: 'comic-standard', label: 'Comic Book', dimensions: '6.625 × 10.25 in / 168 × 260 mm' },
] as const;

const MAGAZINE_SIZES = [
  { id: 'a4', label: 'A4', dimensions: '8.27 × 11.69 in / 210 × 297 mm' },
  { id: 'us-letter', label: 'US Letter', dimensions: '8.5 × 11 in / 216 × 279 mm' },
] as const;

const YEARBOOK_SIZES = [
  { id: 'a4', label: 'A4', dimensions: '8.27 × 11.69 in / 210 × 297 mm' },
  { id: 'us-letter', label: 'US Letter', dimensions: '8.5 × 11 in / 216 × 279 mm' },
  { id: 'a4-landscape', label: 'A4 Landscape', dimensions: '11.69 × 8.27 in / 297 × 210 mm' },
  { id: 'us-letter-landscape', label: 'US Letter Landscape', dimensions: '11 × 8.5 in / 279 × 216 mm' },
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
        src="/assets/aistudio/Minimalist_White_Paper_Stack_Close-Up_1045b5eb.webp"
        alt="60# uncoated white paper stack close-up"
        fallbackTitle="60# Uncoated White"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <SafeImage
      src="/assets/aistudio/Curved_Edge_White_Paper_Stack_0541cced.webp"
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
  const [openEstimate, setOpenEstimate] = useState<string | null>(null);
  const [sizeMenuOpen, setSizeMenuOpen] = useState<boolean>(false);
  const [isBookOpen, setIsBookOpen] = useState<boolean>(false);
  const sizeDropdownRef = useRef<HTMLDivElement>(null);
  const sectionRootRef = useRef<HTMLDivElement>(null);
  const optionsStartRef = useRef<HTMLDivElement>(null);
  const mainPreviewRef = useRef<HTMLDivElement>(null);

  const showMobileMini = useMobileMiniPreviewVisibility({
    sectionRootRef,
    optionsStartRef,
    mainPreviewRef,
  });

  useEffect(() => {
    if (!sizeMenuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        sizeDropdownRef.current &&
        !sizeDropdownRef.current.contains(event.target as Node)
      ) {
        setSizeMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSizeMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [sizeMenuOpen]);

  const selectedSize = bookSizes.find((s) => s.id === bookSizeId);
  const selectedBinding = availableBindings.find((b) => b.id === bindingId);
  const selectedInterior = availableInteriors.find((c) => c.id === interiorId);
  const selectedPaper = availablePapers.find((p) => p.id === paperId);
  const selectedFinish = COVER_FINISHES.find((f) => f.id === finishId);

  const parsedPages = Number(pageCount);
  const hasValidPages =
    pageCount.trim() !== '' &&
    Number.isInteger(parsedPages) &&
    parsedPages >= 1 &&
    parsedPages <= 9999;

  const isComplete = Boolean(
    selectedSize && hasValidPages && selectedBinding && selectedInterior && selectedPaper && selectedFinish
  );

  const resetAll = () => {
    setBookSizeId(initialSizeId);
    setPageCount('');
    setBindingId('');
    setInteriorId('');
    setPaperId('');
    setFinishId('');
    setIsBookOpen(false);
    setSizeMenuOpen(false);
  };

  return (
    <div ref={sectionRootRef} className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E8D5B7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Step-by-Step Book Options */}
        <div className="lg:col-span-7 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#5B4632]">
            {productTitle}
          </h2>

          {/* 1. Book Size & Page Count */}
          <div ref={optionsStartRef}>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Book Size &amp; Page Count
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
              <div className="sm:col-span-8" ref={sizeDropdownRef}>
                <span id="book-size-label" className="sr-only">
                  Book Size
                </span>
                <div className="relative">
                  <button
                    id="book-size-select"
                    type="button"
                    disabled={isComicBook}
                    aria-labelledby="book-size-label"
                    aria-haspopup={isComicBook ? undefined : 'listbox'}
                    aria-expanded={isComicBook ? undefined : sizeMenuOpen}
                    onClick={() => {
                      if (!isComicBook) setSizeMenuOpen((prev) => !prev);
                    }}
                    className={`w-full h-12 pl-4 border rounded-none text-[15px] sm:text-base text-left flex items-center justify-between gap-2 transition-colors focus:outline-none ${
                      isComicBook
                        ? 'pr-4 bg-[#F5E7CF] text-[#7A634C] border-[#E8D5B7] cursor-default'
                        : sizeMenuOpen
                          ? 'pr-11 bg-[#FFFDF9] border-[#C86B28] cursor-pointer'
                          : 'pr-11 bg-[#FFFDF9] border-[#DEC7A3] hover:border-[#C86B28] cursor-pointer'
                    }`}
                  >
                    <span className="truncate">
                      {selectedSize ? (
                        isComicBook ? (
                          <span className="font-normal text-[#7A634C]">
                            {selectedSize.label} ({selectedSize.dimensions})
                          </span>
                        ) : (
                          <>
                            <span className="font-medium text-[#5B4632]">{selectedSize.label}</span>{' '}
                            <span className="text-[#7A634C] text-sm">
                              ({selectedSize.dimensions})
                            </span>
                          </>
                        )
                      ) : (
                        <span className="text-[#7A634C]">Select Book Size</span>
                      )}
                    </span>
                    {!isComicBook && (
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 absolute right-3.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${
                          sizeMenuOpen ? 'text-[#C86B28] rotate-180' : 'text-[#5B4632]'
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {sizeMenuOpen && !isComicBook && (
                      <motion.div
                        role="listbox"
                        aria-labelledby="book-size-label"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                        className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 bg-[#FFFDF9] border border-[#DEC7A3] rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.12)] max-h-[55vh] sm:max-h-80 overflow-y-auto divide-y divide-[#F0E2CA]"
                      >
                        {bookSizes.map((size) => {
                          const isSelected = size.id === bookSizeId;
                          return (
                            <button
                              key={size.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setBookSizeId(size.id);
                                setSizeMenuOpen(false);
                              }}
                              className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#FBF3E4] text-[#5B4632]'
                                  : 'bg-[#FFFDF9] hover:bg-[#FBF3E4]/65 text-[#5B4632]'
                              }`}
                            >
                              <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
                                <span
                                  className={`text-[15px] sm:text-base tracking-[-0.01em] ${
                                    isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#5B4632]'
                                  }`}
                                >
                                  {size.label}
                                </span>
                                <span className="text-[13px] sm:text-sm text-[#7A634C] tabular-nums">
                                  {size.dimensions}
                                </span>
                              </div>
                              {isSelected && (
                                <Check
                                  className="w-4 h-4 text-[#C86B28] shrink-0"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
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
                  aria-valuemin={1}
                  aria-valuemax={9999}
                  placeholder="Page Count"
                  value={pageCount}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 4);
                    setPageCount(digitsOnly);
                  }}
                  className="w-full h-12 px-4 bg-[#FFFDF9] border border-[#DEC7A3] focus:border-[#C86B28] rounded-none text-[15px] sm:text-base text-[#5B4632] placeholder:text-[#7A634C] tabular-nums focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 2. Binding Type */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Binding Type
            </h3>

            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7A634C] mb-2.5">
                  Paperback Options
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {availablePaperbackBindings.map((option) => {
                    const isSelected = bindingId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setBindingId(option.id)}
                        aria-pressed={isSelected}
                        className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                          isSelected
                            ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                            : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                        }`}
                      >
                        <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                          <BindingThumbnail id={option.id} />
                        </div>
                        <span
                          className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                            isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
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
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7A634C] mb-2.5">
                    Hardcover Options
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {availableHardcoverBindings.map((option) => {
                      const isSelected = bindingId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setBindingId(option.id)}
                          aria-pressed={isSelected}
                          className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                            isSelected
                              ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                              : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                            <BindingThumbnail id={option.id} />
                          </div>
                          <span
                            className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                              isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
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
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Interior Color
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {availableInteriors.map((option) => {
                const isSelected = interiorId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setInteriorId(option.id);
                      setIsBookOpen(true);
                    }}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <InteriorThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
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
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Paper Type
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {availablePapers.map((option) => {
                const isSelected = paperId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPaperId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <PaperThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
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
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Cover Finish
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {COVER_FINISHES.map((option) => {
                const isSelected = finishId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFinishId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <FinishThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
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
          <div className="border-t border-[#E8D5B7] divide-y divide-[#E8D5B7]">
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenEstimate((prev) => (prev === 'bulk' ? null : 'bulk'))
                }
                aria-expanded={openEstimate === 'bulk'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#7A634C] hover:text-[#5B4632] transition-colors cursor-pointer"
              >
                <span>Bulk Order &amp; Production Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'bulk' ? 'rotate-180 text-[#C86B28]' : ''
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
                    <p className="pb-4 text-sm text-[#7A634C] leading-relaxed">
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
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#7A634C] hover:text-[#5B4632] transition-colors cursor-pointer"
              >
                <span>Quantity &amp; Shipping Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'shipping' ? 'rotate-180 text-[#C86B28]' : ''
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
                    <p className="pb-4 text-sm text-[#7A634C] leading-relaxed">
                      Orders pack in moisture-protected double-walled export cartons with tracked door-to-door worldwide courier delivery included in your quote.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Live Preview & Configuration Summary */}
        <div
          ref={mainPreviewRef}
          className="lg:col-span-5 lg:sticky lg:top-[max(5.5rem,calc(50vh-17rem))]"
        >
          <div className="bg-[#FBF3E4] border border-[#E8D5B7] rounded-none overflow-hidden">
            {/* Interactive 3D Book Preview Viewport */}
            <div className="relative aspect-[16/11] w-full rounded-none overflow-hidden bg-[#F5D292]/30 border-b border-[#E8D5B7]">
              <BookPreview3D
                productType={productType}
                sizeId={selectedSize?.id || bookSizeId || 'us-trade'}
                sizeLabel={selectedSize?.label || productTitle}
                pageCount={hasValidPages ? parsedPages : 180}
                bindingId={selectedBinding?.id || 'perfect-bound'}
                interiorId={
                  selectedInterior?.id ||
                  (isPhotoBook || hasSeparateCoverCount ? 'prem-color' : 'std-bw')
                }
                paperId={
                  selectedPaper?.id ||
                  (isPhotoBook || isYearbook
                    ? '80-coated'
                    : hasSeparateCoverCount
                      ? '70-coated'
                      : '60-cream')
                }
                finishId={selectedFinish?.id || 'matte'}
                isOpen={isBookOpen}
                onToggleOpen={() => setIsBookOpen((prev) => !prev)}
              />
            </div>

            <div className="p-5 sm:p-6">
              {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Book Size
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632]">
                  {selectedSize?.label ?? '—'}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  {hasSeparateCoverCount ? 'Interior Page Count' : 'Page Count'}
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632] tabular-nums">
                  {hasValidPages ? `${parsedPages} pages` : '—'}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Binding Type
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632]">
                  {selectedBinding?.label ?? '—'}
                </div>
              </div>

              {hasSeparateCoverCount ? (
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Cover Page Count
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">1 or 2</div>
                </div>
              ) : (
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Interior Color
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">
                    {selectedInterior?.label ?? '—'}
                  </div>
                </div>
              )}

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Paper Type
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632]">
                  {selectedPaper?.label ?? '—'}
                </div>
              </div>

              {hasSeparateCoverCount ? (
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Interior Color
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">
                    {selectedInterior?.label ?? '—'}
                  </div>
                </div>
              ) : null}

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                  Cover Finish
                </div>
                <div className="mt-0.5 font-semibold text-[#5B4632]">
                  {selectedFinish?.label ?? '—'}
                </div>
              </div>
            </div>

            {/* Reset & Specs Actions */}
            <div className="mt-5 pt-5 border-t border-[#E8D5B7] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-4 text-xs font-medium text-[#5B4632] bg-[#FFFDF9] hover:bg-[#F5D292]/35 border border-[#E8D5B7] rounded-full transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Reset Options</span>
              </button>
              <span className="text-xs font-medium text-[#7A634C]">
                Free File Check
              </span>
            </div>

            {/* Coming Soon Price + Primary CTA */}
            <div className="mt-5 pt-5 border-t border-[#E8D5B7]">
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <span className="text-xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                  Coming Soon
                </span>
                <span className="text-xs text-[#7A634C]">per {productTitle}</span>
              </div>

              <button
                type="button"
                onClick={onContactClick}
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
              >
                <span>Request {productTitle} Quote</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-[#7A634C] text-center">
                Bulk orders only — further discounts are available. Contact us for custom bulk rates.
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom-Right Floating Corner Preview (portaled to body so fixed positioning stays pinned to viewport) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showMobileMini && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                onClick={() =>
                  mainPreviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
                aria-label="Scroll to full book preview"
                className="lg:hidden fixed bottom-4 right-4 z-30 w-[136px] p-0 bg-[#FFFDF9] border border-[#C86B28]/45 rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.2)] overflow-hidden text-left cursor-pointer"
              >
                <div className="h-[92px] w-full bg-[#F5D292]/30">
                  <BookPreview3D
                    compact
                    productType={productType}
                    sizeId={selectedSize?.id || bookSizeId || 'us-trade'}
                    sizeLabel={selectedSize?.label || productTitle}
                    pageCount={hasValidPages ? parsedPages : 180}
                    bindingId={selectedBinding?.id || 'perfect-bound'}
                    interiorId={
                      selectedInterior?.id ||
                      (isPhotoBook || hasSeparateCoverCount ? 'prem-color' : 'std-bw')
                    }
                    paperId={
                      selectedPaper?.id ||
                      (isPhotoBook || isYearbook
                        ? '80-coated'
                        : hasSeparateCoverCount
                          ? '70-coated'
                          : '60-cream')
                    }
                    finishId={selectedFinish?.id || 'matte'}
                    isOpen={isBookOpen}
                  />
                </div>
                <div className="px-2.5 py-1.5 border-t border-[#E8D5B7] bg-[#FFFDF9] text-center truncate">
                  <span className="text-[11px] font-medium text-[#7A634C]">Price: </span>
                  <span className="text-[11px] font-semibold tracking-[-0.01em] text-[#5B4632]">
                    Soon
                  </span>
                </div>
              </motion.button>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
