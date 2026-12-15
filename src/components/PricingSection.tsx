import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, PRINT_SERVICES } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';
import { PrintBookConfigurator } from './PrintBookConfigurator';
import { CalendarConfigurator } from './CalendarConfigurator';
import { PanaflexConfigurator } from './PanaflexConfigurator';
import { VisitingCardConfigurator } from './VisitingCardConfigurator';
import { IdCardConfigurator } from './IdCardConfigurator';
import { DiaryConfigurator } from './DiaryConfigurator';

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
    serviceId: 'photo-books',
    image: IMAGES.photoBooks,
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
    image: IMAGES.magazines,
    imageAlt: 'Printed fashion and editorial magazine issues fanned on stone',
  },
  {
    id: 'yearbook',
    label: 'Yearbook',
    serviceId: 'yearbooks',
    image: IMAGES.yearbook,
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
    image: IMAGES.customCalendars,
    imageAlt: 'Custom printed monthly wall calendar edition',
  },
  {
    id: 'diary-pen',
    label: 'Diary & Pen',
    serviceId: 'custom-diary',
    image: IMAGES.customDiary,
    imageAlt: 'Black leather hardcover custom diary and pen gift box set',
  },
  {
    id: 'panaflex',
    label: 'Panaflex',
    serviceId: 'panaflex',
    image: IMAGES.panaflex,
    imageAlt: 'Freshly printed large-format Panaflex vinyl banners in a print studio',
  },
  {
    id: 'visiting-card',
    label: 'Visiting Card',
    serviceId: 'custom-visiting-cards',
    image: IMAGES.customVisitingCards,
    imageAlt: 'Stacked thick matte cotton custom visiting cards on a neutral stone surface',
  },
  {
    id: 'id-card',
    label: 'ID Card',
    serviceId: 'custom-id-cards',
    image: IMAGES.customIdCards,
    imageAlt: 'Custom printed corporate and school ID badges clipped to printed lanyard ribbons',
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
    <section id="pricing" className="bg-[#FFFDF9] py-12 sm:py-20 border-b border-[#E8D5B7]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6">
        {/* Top Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start lg:items-center">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 18, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: SMOOTH_EASE }}
              className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.04em] leading-[1.02] text-[#5B4632] [text-wrap:balance] will-change-[transform,opacity,filter]"
            >
              Pricing Calculator
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.08, ease: SMOOTH_EASE }}
              className="mt-3 sm:mt-4 text-sm sm:text-base text-[#7A634C] leading-relaxed max-w-xl will-change-[transform,opacity,filter]"
            >
              Select your print format below to inspect paper and binding options, explore product details, or request a tailored bulk printing quote.
            </motion.p>
          </div>

          <FadeIn delay={0.12} className="lg:col-span-5">
            <div className="space-y-4 text-sm sm:text-base">
              <div>
                <p className="text-[#7A634C]">Need details about product options?</p>
                <button
                  type="button"
                  onClick={onServicesClick}
                  className="mt-1 inline-block font-medium text-[#C86B28] underline underline-offset-4 decoration-[#F5D292] hover:text-[#5B4632] hover:decoration-[#C86B28] transition-colors cursor-pointer"
                >
                  More about our products
                </button>
              </div>

              <div>
                <p className="text-[#7A634C]">Get volume pricing on bulk orders</p>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="mt-1 inline-block font-medium text-[#C86B28] underline underline-offset-4 decoration-[#F5D292] hover:text-[#5B4632] hover:decoration-[#C86B28] transition-colors cursor-pointer"
                >
                  Contact us
                </button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Product Type Row */}
        <FadeIn delay={0.16}>
          <div className="mt-8 sm:mt-12 flex flex-col xl:flex-row xl:items-center gap-3 sm:gap-4 xl:gap-5">
            <div className="flex items-center justify-between xl:block xl:w-28 shrink-0">
              <span className="text-sm sm:text-base font-medium text-[#5B4632] leading-snug block">
                Product Type
              </span>

              <div className="flex items-center gap-1 xl:hidden">
                <button
                  type="button"
                  onClick={() => scrollCarousel('prev')}
                  aria-label="Scroll product types left"
                  className="w-8 h-8 flex items-center justify-center border border-[#E8D5B7] bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-[#C86B28] text-[#5B4632] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('next')}
                  aria-label="Scroll product types right"
                  className="w-8 h-8 flex items-center justify-center border border-[#E8D5B7] bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-[#C86B28] text-[#5B4632] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              className="flex-1 flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-0 xl:grid xl:grid-cols-11 xl:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {CALCULATOR_PRODUCTS.map((product) => {
                const isSelected = selectedId === product.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedId(product.id)}
                    aria-pressed={isSelected}
                    className={`shrink-0 w-[38%] sm:w-[22%] md:w-[18%] lg:w-[13.5%] xl:w-auto snap-start group p-0 rounded-none overflow-hidden text-center transition-colors duration-200 cursor-pointer border-y border-r first:border-l border-[#E8D5B7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] ${
                      isSelected
                        ? 'relative z-10 bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.label}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <span
                      className={`px-2 py-2.5 block text-xs sm:text-[13px] tracking-[-0.01em] truncate ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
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
          ) : selectedProduct.id === 'panaflex' ? (
            <motion.div
              key="panaflex-configurator"
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.34, ease: SMOOTH_EASE }}
            >
              <PanaflexConfigurator onContactClick={onContactClick} />
            </motion.div>
          ) : selectedProduct.id === 'visiting-card' ? (
            <motion.div
              key="visiting-card-configurator"
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.34, ease: SMOOTH_EASE }}
            >
              <VisitingCardConfigurator onContactClick={onContactClick} />
            </motion.div>
          ) : selectedProduct.id === 'id-card' ? (
            <motion.div
              key="id-card-configurator"
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.34, ease: SMOOTH_EASE }}
            >
              <IdCardConfigurator onContactClick={onContactClick} />
            </motion.div>
          ) : selectedProduct.id === 'diary-pen' ? (
            <motion.div
              key="diary-configurator"
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.34, ease: SMOOTH_EASE }}
            >
              <DiaryConfigurator onContactClick={onContactClick} />
            </motion.div>
          ) : (
            <motion.div
              key={selectedProduct.id}
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
              transition={{ duration: 0.32, ease: SMOOTH_EASE }}
              className="mt-8 sm:mt-10 bg-[#FBF3E4] border border-[#E8D5B7] rounded-[20px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#C86B28]">
                  {selectedProduct.label} · Instant Cost Calculator
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                  Coming Soon
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#7A634C] leading-relaxed max-w-xl">
                  Automated pricing for <span className="font-medium text-[#5B4632]">{selectedProduct.label}</span> bulk orders is currently being finalized. Share your quantity and specs for a fast, itemized quote including worldwide delivery.
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="inline-flex items-center justify-center gap-2.5 h-9 px-11 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {matchedService && (
                <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#E8D5B7] rounded-[16px] p-5 sm:p-6 space-y-4">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-[0.06em] text-[#7A634C]">
                      Available Trim Sizes
                    </div>
                    <p className="mt-1 text-sm text-[#5B4632]">{matchedService.sizes}</p>
                  </div>
                  <div className="border-t border-[#E8D5B7] pt-3">
                    <div className="text-xs font-medium uppercase tracking-[0.06em] text-[#7A634C]">
                      Paper Options
                    </div>
                    <p className="mt-1 text-sm text-[#5B4632]">{matchedService.papers}</p>
                  </div>
                  <div className="border-t border-[#E8D5B7] pt-3">
                    <div className="text-xs font-medium uppercase tracking-[0.06em] text-[#7A634C]">
                      Binding &amp; Finish
                    </div>
                    <p className="mt-1 text-sm text-[#5B4632]">{matchedService.binding}</p>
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
