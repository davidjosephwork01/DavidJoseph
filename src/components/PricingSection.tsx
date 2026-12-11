import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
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
    image: IMAGES.hero,
    imageAlt: 'Printed hardcover and paperback books on a studio workbench',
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
    image: IMAGES.magazines,
    imageAlt: 'Minimalist printed editorial magazines',
  },
  {
    id: 'yearbook',
    label: 'Yearbook',
    serviceId: 'yearbooks',
    image: IMAGES.yearbook,
    imageAlt: 'Hardcover school and university yearbook edition',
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
    imageAlt: 'Printed desk and wall calendars with twin-loop binding',
  },
  {
    id: 'diary-pen',
    label: 'Diary & Pen',
    serviceId: 'custom-diary',
    image: IMAGES.customDiary,
    imageAlt: 'Custom linen hardcover daily diaries',
  },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function PricingSection({ onContactClick, onServicesClick }: PricingSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(CALCULATOR_PRODUCTS[0].id);

  const selectedProduct =
    CALCULATOR_PRODUCTS.find((p) => p.id === selectedId) ?? CALCULATOR_PRODUCTS[0];
  const matchedService = PRINT_SERVICES.find(
    (s) => s.id === selectedProduct.serviceId
  );

  return (
    <section id="pricing" className="bg-white py-12 sm:py-20 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Top Split Header matching reference layout in monochrome website theme */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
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
              initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.14, ease: SMOOTH_EASE }}
              className="mt-4 sm:mt-5 text-base sm:text-lg text-[#525252] leading-relaxed max-w-xl will-change-[transform,opacity,filter]"
            >
              Select your print format below to inspect paper and binding options, explore product details, or request a tailored bulk printing quote.
            </motion.p>
          </div>

          <FadeIn delay={0.12} className="lg:col-span-5">
            <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-6 sm:p-7 flex items-start gap-5">
              <div className="w-12 h-12 rounded-[12px] bg-white border border-[#E5E5E5] flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6 text-[#0A0A0A]" strokeWidth={1.5} aria-hidden="true" />
              </div>

              <div className="space-y-3.5 text-sm">
                <div>
                  <p className="text-[#525252]">Need details about product options?</p>
                  <button
                    type="button"
                    onClick={onServicesClick}
                    className="mt-0.5 font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0A0A0A]/40 hover:decoration-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    More about our products
                  </button>
                </div>

                <div>
                  <p className="text-[#525252]">Get volume pricing on bulk orders</p>
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="mt-0.5 font-medium text-[#0A0A0A] underline underline-offset-4 decoration-[#0A0A0A]/40 hover:decoration-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    Contact us
                  </button>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Choose a Product Type Row */}
        <FadeIn delay={0.16}>
          <div className="mt-12 sm:mt-16 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-6">
            <div className="lg:w-36 shrink-0">
              <span className="text-sm sm:text-base font-medium text-[#0A0A0A] leading-snug block">
                Choose a product type
              </span>
            </div>

            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {CALCULATOR_PRODUCTS.map((product) => {
                const isSelected = selectedId === product.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedId(product.id)}
                    aria-pressed={isSelected}
                    className={`group p-2.5 rounded-[12px] text-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'bg-white border-2 border-[#0A0A0A]'
                        : 'bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A]/40'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden bg-[#F5F5F5] border border-[#E5E5E5]/70">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.label}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <span
                      className={`mt-2.5 block text-xs sm:text-[13px] tracking-[-0.01em] truncate ${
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
