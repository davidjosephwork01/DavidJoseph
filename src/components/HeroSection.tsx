import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORY_SHOWCASE, IMAGES } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';
import { ProcessSection } from './ProcessSection';
import { FaqSection } from './FaqSection';

interface HeroSectionProps {
  onServicesClick: () => void;
  onContactClick: () => void;
}

const QUALITY_PROMISES = [
  {
    spec: 'Prepress · Bleed & Margins',
    title: 'Careful File Check',
    description:
      'Every manuscript and cover PDF is checked for bleed, spine alignment, margins, and image resolution before press.',
  },
  {
    spec: 'Inspection · Every Run',
    title: 'Quality-Inspected Every Batch',
    description:
      'Production specialists inspect ink density, page registration, and color consistency across the run.',
  },
  {
    spec: 'Press · Color & Ink Balance',
    title: 'Consistent Color & Ink Density',
    description:
      'Calibrated CMYK profiles and clean black ink density keep illustrations, photos, and text uniform across every sheet.',
  },
  {
    spec: 'Bindery · Sewn & PUR',
    title: 'Durable Binding',
    description:
      'Built for repeated handling with clean spines, Smyth-sewn signatures, strong PUR adhesive, and twin-loop Wire-O.',
  },
  {
    spec: 'Finish · Clean Trim',
    title: 'Clean Trim & Edge Precision',
    description:
      'Accurate guillotine cutting and scored cover folds ensure flush edges and crisp alignment on every copy.',
  },
  {
    spec: 'Dispatch · Export Cartons',
    title: 'Worldwide Tracked Delivery',
    description:
      'Moisture-protected export cartons shipped in bulks door-to-door worldwide with reliable international courier partners.',
  },
];

const QUALITY_PILLARS = [
  {
    title: 'Paper Selection',
    description:
      'Uncoated cream and bright white stocks, low-bleed offset sheets, and coated matte or gloss art papers matched to how your edition will be read and handled.',
  },
  {
    title: 'Print Clarity',
    description:
      'Sharp black typography, clean fine line art, and smooth tonal gradients with careful ink density control from the first page to the last.',
  },
  {
    title: 'Binding Strength',
    description:
      'From flexible PUR perfect binding to lay-flat Smyth-sewn hardcovers and twin-loop Wire-O coils, every edition is bound to hold up over time.',
  },
];

export function HeroSection({
  onServicesClick,
  onContactClick,
}: HeroSectionProps) {
  const smoothEase = [0.22, 1, 0.36, 1] as const;
  const categoryCarouselRef = useRef<HTMLDivElement>(null);
  const [activeCategorySlide, setActiveCategorySlide] = useState(0);

  const handleCategoryScroll = () => {
    const container = categoryCarouselRef.current;
    if (!container) return;
    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const cardStep = firstCard.offsetWidth;
    if (cardStep <= 0) return;
    const nextIndex = Math.round(container.scrollLeft / cardStep);
    setActiveCategorySlide(
      Math.max(0, Math.min(CATEGORY_SHOWCASE.length - 1, nextIndex))
    );
  };

  const scrollToCategorySlide = (index: number) => {
    const container = categoryCarouselRef.current;
    if (!container) return;
    const clampedIndex = Math.max(
      0,
      Math.min(CATEGORY_SHOWCASE.length - 1, index)
    );
    const targetChild = container.children[clampedIndex] as HTMLElement | undefined;
    if (!targetChild) return;
    container.scrollTo({
      left: Math.max(0, targetChild.offsetLeft - 16),
      behavior: 'smooth',
    });
    setActiveCategorySlide(clampedIndex);
  };

  return (
    <div id="home">
      {/* 1. Hero + 2. Quality Promise Strip */}
      <section className="bg-[#FFFDF9] pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-[#E8D5B7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-center text-center pt-4 sm:pt-8">
            <motion.div
              initial={{ opacity: 0, y: 14, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.08, ease: smoothEase }}
              className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[-0.01em] text-[#5B4632] mb-6 sm:mb-8 will-change-[transform,opacity,filter]"
            >
              <span className="px-3.5 py-0.5 rounded-full bg-[#F5D292]/45 border border-[#C86B28] text-[#5B4632]">
                Premium Printing
              </span>
              <span>Delivered Worldwide in Bulks</span>
            </motion.div>

            <h1 className="text-[48px] sm:text-[72px] lg:text-[96px] font-medium uppercase leading-[0.98] tracking-[-0.04em] text-[#5B4632] [text-wrap:balance] max-w-4xl">
              {['Printing', 'Press'].map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 24, filter: 'blur(18px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.95,
                    delay: 0.22 + idx * 0.16,
                    ease: smoothEase,
                  }}
                  className="inline-block mr-[0.24em] last:mr-0 will-change-[transform,opacity,filter]"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.52, ease: smoothEase }}
              className="mt-6 sm:mt-8 text-xs sm:text-sm font-medium uppercase tracking-[0.03em] text-[#7A634C] leading-relaxed max-w-md mx-auto will-change-[transform,opacity,filter]"
            >
              Story books, magazines, educational books, and more.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.78, delay: 0.66, ease: smoothEase }}
              className="mt-7 flex justify-center will-change-[transform,opacity,filter]"
            >
              <button
                type="button"
                onClick={onServicesClick}
                className="inline-flex items-center justify-center gap-2.5 h-9 px-11 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Explore Services</span>
              </button>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.99, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.95, delay: 0.78, ease: smoothEase }}
          className="mt-12 sm:mt-16 w-full overflow-hidden border-y border-[#E8D5B7] bg-[#FBF3E4] aspect-[16/9] max-h-[540px] will-change-[transform,opacity,filter]"
        >
          <SafeImage
            src={IMAGES.hero}
            alt="Finished hardcover books, paperbacks, and custom notebooks on a print studio workbench"
            fallbackTitle="Book & Custom Notebook Print Collection"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* 2. Quality points */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-14 gap-y-8 sm:gap-y-10">
            {QUALITY_PROMISES.map(({ title }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.78,
                  delay: index * 0.05,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className="will-change-[transform,opacity,filter]"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 bg-[#C86B28] shrink-0 mt-[0.42em]"
                  />
                  <h2 className="text-base sm:text-[18px] font-medium uppercase leading-[1.2] tracking-[-0.01em] text-[#5B4632]">
                    {title}
                  </h2>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Category Cards */}
      <section className="bg-[#FBF3E4] py-16 sm:py-24 border-b border-[#E8D5B7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#5B4632] [text-wrap:balance]">
                  Categories
                </h2>
              </div>

              <button
                type="button"
                onClick={onServicesClick}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-[#5B4632] bg-[#FFFDF9] hover:bg-[#F5D292]/40 border border-[#5B4632] rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              >
                <span>View all services</span>
                <ArrowRight className="w-4 h-4 text-[#C86B28]" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </FadeIn>

          <div
            ref={categoryCarouselRef}
            onScroll={handleCategoryScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-0 -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 sm:gap-0 sm:border-t sm:border-l sm:border-[#E8D5B7]"
          >
            {CATEGORY_SHOWCASE.map(({ category, image, imageAlt }, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.78,
                  delay: index * 0.06,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className="shrink-0 w-[76%] snap-start sm:w-auto sm:shrink"
              >
                <button
                  type="button"
                  onClick={onServicesClick}
                  className={`group relative w-full h-full text-left bg-[#FFFDF9] hover:bg-[#F5D292]/20 border-t border-b border-r border-[#E8D5B7] ${
                    index === 0 ? 'border-l sm:border-l-0' : ''
                  } sm:border-t-0 rounded-none overflow-hidden transition-colors duration-200 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C86B28]`}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#F5D292]/20 border-b border-[#E8D5B7]">
                    <SafeImage
                      src={image}
                      alt={imageAlt}
                      fallbackTitle={category}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex items-center justify-between gap-3 flex-1">
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.03em] leading-snug text-[#5B4632]">
                      {category}
                    </h3>
                    <ArrowRight
                      className="w-4 h-4 text-[#7A634C] group-hover:text-[#C86B28] group-hover:translate-x-0.5 transition-all duration-200 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </motion.div>
            ))}
          </div>

          <div className="flex sm:hidden items-center justify-between mt-5">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Category slides">
              {CATEGORY_SHOWCASE.map(({ category }, index) => {
                const isActive = activeCategorySlide === index;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-label={`Show ${category}`}
                    aria-selected={isActive}
                    onClick={() => scrollToCategorySlide(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-6 bg-[#C86B28]'
                        : 'w-1.5 bg-[#5B4632]/25 hover:bg-[#5B4632]/50'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous category"
                onClick={() => scrollToCategorySlide(activeCategorySlide - 1)}
                disabled={activeCategorySlide === 0}
                className="w-9 h-9 rounded-full bg-[#FFFDF9] border border-[#E8D5B7] hover:border-[#C86B28] flex items-center justify-center text-[#5B4632] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Next category"
                onClick={() => scrollToCategorySlide(activeCategorySlide + 1)}
                disabled={activeCategorySlide === CATEGORY_SHOWCASE.length - 1}
                className="w-9 h-9 rounded-full bg-[#FFFDF9] border border-[#E8D5B7] hover:border-[#C86B28] flex items-center justify-center text-[#5B4632] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why our quality stands out */}
      <section className="bg-[#FFFDF9] py-16 sm:py-24 border-b border-[#E8D5B7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="max-w-4xl mb-14 sm:mb-20">
              <h2 className="text-[38px] sm:text-[60px] lg:text-[74px] font-normal uppercase leading-[0.98] tracking-[-0.03em] text-[#5B4632] [text-wrap:balance]">
                Why Our Quality Stands Out on Every Page
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-14 gap-y-12 sm:gap-y-14">
            {QUALITY_PILLARS.map(({ title, description }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.78,
                  delay: index * 0.05,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className="will-change-[transform,opacity,filter]"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 bg-[#C86B28] shrink-0 mt-[0.42em]"
                  />
                  <h3 className="text-base sm:text-[18px] font-medium uppercase leading-[1.2] tracking-[-0.01em] text-[#5B4632]">
                    {title}
                  </h3>
                </div>
                <p className="mt-4 pl-5 text-sm sm:text-[15px] text-[#7A634C] leading-[1.55]">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process */}
      <ProcessSection onContactClick={onContactClick} />

      {/* 6. FAQ */}
      <FaqSection />
    </div>
  );
}
