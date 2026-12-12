import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, PRINT_SERVICES } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';
import { PrintBookConfigurator } from './PrintBookConfigurator';
import { CalendarConfigurator } from './CalendarConfigurator';

interface PricingSectionProps {
  onContactClick: () => void;
  onServicesClick: () => void;
}

interface CalculatorProduct {
  id: string;
  label: string;
  serviceId: string;
  image: string;
  imageAlt: string;
}

const CALCULATOR_PRODUCTS: CalculatorProduct[] = [
  {
    id: 'print-book',
    label: 'Print Book',
    serviceId: 'all-print-books',
    image: IMAGES.printBook,
    imageAlt: 'Illustrated hardcover book edition with printed cover and spine',
  },
  {
    id: 'photo-book',
    label: 'Photo Book',
    serviceId: 'storybook',
    image: IMAGES.storybook,
    imageAlt: 'Linen-bound Smyth-sewn hardcover photo books',
  },
  {
    id: 'comic-book',
    label: 'Comic Book',
    serviceId: 'comic-books',
    image: IMAGES.comicBooks,
    imageAlt: 'Printed graphic novels and comic book editions',
  },
  {
    id: 'magazine',
    label: 'Magazine',
    serviceId: 'magazines',
    image: '/assets/aistudio/Vogue_Fashion_Covers_Fan_Spread_96aecd44.png',
    imageAlt: 'Printed fashion and editorial magazine issues fanned on stone',
  },
  {
    id: 'yearbook',
    label: 'Yearbook',
    serviceId: 'yearbooks',
    image: '/assets/aistudio/Oak_Valley_2025_Yearbook_Cover_6d0759e9.png',
    imageAlt: 'Hardcover 2025 school yearbook edition',
  },
  {
    id: 'notebook',
    label: 'Notebook',
    serviceId: 'notebooks',
    image: IMAGES.notebooks,
    imageAlt: 'Custom Wire-O notebooks opened flat',
  },
  {
    id: 'calendar',
    label: 'Calendar',
    serviceId: 'custom-calendars',
    image: '/assets/aistudio/August_2024_Family_Calendar_Mockup_262bb043.png',
    imageAlt: 'Custom printed monthly wall calendar edition',
  },
  {
    id: 'diary-pen',
    label: 'Diary & Pen',
    serviceId: 'custom-diary',
    image: '/assets/aistudio/Luxury_Black_Journal_and_Pen_Gift_Set_92309f26.png',
    imageAlt: 'Black leather hardcover custom diary and pen gift box set',
  },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function PricingSection({ onContactClick, onServicesClick }: PricingSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(CALCULATOR_PRODUCTS[0].id);
  const carouselRef = useRef<HTMLDivElement>(null);

  const selectedProduct =
    CALCULATOR_PRODUCTS.find((p) => p.id === selectedId) ?? CALCULATOR_PRODUCTS[0];
  const matchedService = PRINT_SERVICES.find(
    (s) => s.id === selectedProduct.serviceId
  );

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = Math.max(180, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id="pricing" className="bg-white py-12 sm:py-20 border-b border-[#E5E5E5]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6">
        {/* Top Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start lg:items-center">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 18, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: SMOOTH_EASE }}
              className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.04em] leading-[1.02] text-[#0A0A0A] [text-wrap:balance] will-change-[transform,opacity,filter]"
            >
              Pricing Calculator
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.08, ease: SMOOTH_EASE }}
              className="mt-3 sm:mt-4 text-sm sm:text-base text-[#525252] leading-relaxed max-w-xl will-change-[transform,opacity,filter]"
            >
              Select your print format below to inspect paper and binding options, explore product details, or request a tailored bulk printing quote.
            </motion.p>
          </div>

          <FadeIn delay={0.12} className="lg:col-span-5">
            <div className="space-y-4 text-sm sm:text-base">
              <div>
                <p className="text-[#525252]">Need details about product options?</p>
                <button
                  type="button"
                  onClick={onServicesClick}
                  className="mt-1 inline-block font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0A0A0A]/40 hover:decoration-[#0A0A0A] transition-colors cursor-pointer"
                >
                  More about our products
                </button>
              </div>

              <div>
                <p className="text-[#525252]">Get volume pricing on bulk orders</p>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="mt-1 inline-block font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0A0A0A]/40 hover:decoration-[#0A0A0A] transition-colors cursor-pointer"
                >
                  Contact us
                </button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Product Type Row */}
        <FadeIn delay={0.16}>
          <div className="mt-8 sm:mt-12 flex flex-col lg:flex-row lg:items-center gap-3 sm:gap-4 lg:gap-5">
            <div className="flex items-center justify-between lg:block lg:w-28 shrink-0">
              <span className="text-sm sm:text-base font-medium text-[#0A0A0A] leading-snug block">
                Product Type
              </span>

              <div className="flex items-center gap-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => scrollCarousel('prev')}
                  aria-label="Scroll product types left"
                  className="w-8 h-8 flex items-center justify-center border border-[#E5E5E5] bg-[#FAFAFA] hover:bg-white hover:border-[#0A0A0A] text-[#0A0A0A] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('next')}
                  aria-label="Scroll product types right"
                  className="w-8 h-8 flex items-center justify-center border border-[#E5E5E5] bg-[#FAFAFA] hover:bg-white hover:border-[#0A0A0A] text-[#0A0A0A] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              className="flex-1 flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-0 lg:grid lg:grid-cols-8 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {CALCULATOR_PRODUCTS.map((product) => {
                const isSelected = selectedId === product.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedId(product.id)}
                    aria-pressed={isSelected}
                    className={`shrink-0 w-[38%] sm:w-[24%] lg:w-auto snap-start group p-0 rounded-none overflow-hidden text-center transition-colors duration-200 cursor-pointer border-y border-r first:border-l border-[#E5E5E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'relative z-10 bg-white border-b-[#0A0A0A] shadow-[inset_0_-1.5px_0_0_#0A0A0A]'
                        : 'bg-[#FAFAFA] hover:bg-white hover:border-b-[#0A0A0A]/45'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#F5F5F5]">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.label}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <span
                      className={`px-2 py-2.5 block text-xs sm:text-[13px] tracking-[-0.01em] truncate ${
                        isSelected ? 'font-semibold text-[#0A0A0A]' : 'font-medium text-[#525252]'
                      }`}
                    >
                      {product.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Active Product Estimator / Configurator */}
        <AnimatePresence mode="wait">
          {selectedProduct.id === 'print-book' ||
          selectedProduct.id === 'photo-book' ||
          selectedProduct.id === 'comic-book' ||
          selectedProduct.id === 'magazine' ||
          selectedProduct.id === 'yearbook' ? (
            <motion.div
              key={`${selectedProduct.id}-configurator`}
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.34, ease: SMOOTH_EASE }}
            >
              <PrintBookConfigurator
                productType={selectedProduct.id}
                onContactClick={onContactClick}
              />
            </motion.div>
          ) : selectedProduct.id === 'calendar' ? (
            <motion.div
              key="calendar-configurator"
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.34, ease: SMOOTH_EASE }}
            >
              <CalendarConfigurator onContactClick={onContactClick} />
            </motion.div>
          ) : (
            <motion.div
              key={selectedProduct.id}
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.32, ease: SMOOTH_EASE }}
              className="mt-8 sm:mt-10 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[20px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#737373]">
                  {selectedProduct.label} · Instant Cost Calculator
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                  Coming Soon
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#525252] leading-relaxed max-w-xl">
                  Automated pricing for <span className="font-medium text-[#0A0A0A]">{selectedProduct.label}</span> bulk orders is currently being finalized. Share your quantity and specs for a fast, itemized quote including worldwide delivery.
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="inline-flex items-center justify-center gap-2.5 h-9 px-11 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {matchedService && (
                <div className="lg:col-span-5 bg-white border border-[#E5E5E5] rounded-[16px] p-5 sm:p-6 space-y-4">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-[0.06em] text-[#737373]">
                      Available Trim Sizes
                    </div>
                    <p className="mt-1 text-sm text-[#0A0A0A]">{matchedService.sizes}</p>
                  </div>
                  <div className="border-t border-[#E5E5E5] pt-3">
                    <div className="text-xs font-medium uppercase tracking-[0.06em] text-[#737373]">
                      Paper Options
                    </div>
                    <p className="mt-1 text-sm text-[#0A0A0A]">{matchedService.papers}</p>
                  </div>
                  <div className="border-t border-[#E5E5E5] pt-3">
                    <div className="text-xs font-medium uppercase tracking-[0.06em] text-[#737373]">
                      Binding &amp; Finish
                    </div>
                    <p className="mt-1 text-sm text-[#0A0A0A]">{matchedService.binding}</p>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
