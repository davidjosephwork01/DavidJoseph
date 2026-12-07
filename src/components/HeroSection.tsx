import { ArrowRight, PackageCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES, SERVICE_CATEGORIES } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';
import { ProcessSection } from './ProcessSection';
import { FaqSection } from './FaqSection';

interface HeroSectionProps {
  onSampleClick: () => void;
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
    title: 'Color Accuracy',
    description:
      'CMYK calibration and press-side color checks help ensure illustrations, photography, and brand covers stay consistent across every copy.',
  },
  {
    title: 'Trim Precision',
    description:
      'Clean, square edges and carefully aligned bleed and cover folds keep spines straight and spreads neat across the entire batch.',
  },
  {
    title: 'Binding Strength',
    description:
      'From flexible PUR perfect binding to lay-flat Smyth-sewn hardcovers and twin-loop Wire-O coils, every edition is bound to hold up over time.',
  },
  {
    title: 'Careful Packing',
    description:
      'Each bulk order is wrapped, cushioned, and sealed in sturdy double-walled export cartons with corner protection for safe international transit.',
  },
  {
    title: 'Prepress Proofing',
    description:
      'Bleed allowances, spine width calculations, and font embedding are verified prior to production so nothing shifts on press.',
  },
  {
    title: 'Batch-to-Batch Consistency',
    description:
      'Standardized paper grading and ink checks help repeat bulk runs match your original approved print quality.',
  },
  {
    title: 'Moisture-Protected Wrapping',
    description:
      'Inner shrink bundles and protective barrier layers help guard paper and covers from humidity during international bulk transit.',
  },
];

export function HeroSection({
  onSampleClick,
  onServicesClick,
  onContactClick,
}: HeroSectionProps) {
  const smoothEase = [0.22, 1, 0.36, 1] as const;

  return (
    <div id="home">
      {/* 1. Hero + 2. Quality Promise Strip */}
      <section className="bg-white pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-[#E5E5E5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-center text-center pt-4 sm:pt-8">
            <motion.div
              initial={{ opacity: 0, y: 14, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.08, ease: smoothEase }}
              className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[-0.01em] text-[#0A0A0A] mb-6 sm:mb-8 will-change-[transform,opacity,filter]"
            >
              <span className="px-3.5 py-0.5 rounded-full border border-[#0A0A0A]">
                Premium Printing
              </span>
              <span>Delivered Worldwide in Bulks</span>
            </motion.div>

            <h1 className="text-[48px] sm:text-[72px] lg:text-[96px] font-medium uppercase leading-[0.98] tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance] max-w-4xl">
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
              className="mt-6 sm:mt-8 text-xs sm:text-sm font-medium uppercase tracking-[0.03em] text-[#0A0A0A]/80 leading-relaxed max-w-md mx-auto will-change-[transform,opacity,filter]"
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
                className="inline-flex items-center justify-center gap-2.5 h-9 px-11 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Explore Services</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.985, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.95, delay: 0.78, ease: smoothEase }}
              className="mt-12 sm:mt-16 w-full rounded-[24px] overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA] aspect-[16/9] max-h-[480px] will-change-[transform,opacity,filter]"
            >
              <SafeImage
                src={IMAGES.hero}
                alt="Finished hardcover books, paperbacks, and custom notebooks on a print studio workbench"
                fallbackTitle="Book & Custom Notebook Print Collection"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* 2. Quality cards */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {QUALITY_PROMISES.map(({ spec, title, description }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28, scale: 0.96, filter: 'blur(12px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.08,
                  ease: [0.19, 1, 0.22, 1],
                }}
                whileHover={{
                  y: -6,
                  transition: { type: 'spring', stiffness: 280, damping: 22 },
                }}
                whileTap={{ scale: 0.99 }}
                className="group relative h-full bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A] rounded-[20px] p-7 sm:p-8 flex flex-col justify-between overflow-hidden transition-colors duration-300 will-change-[transform,opacity,filter]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#0A0A0A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />

                <div>
                  <h2 className="text-xl sm:text-[22px] font-semibold leading-snug tracking-[-0.03em] text-[#0A0A0A] transition-transform duration-300 group-hover:translate-x-0.5">
                    {title}
                  </h2>
                  <p className="mt-3 text-sm text-[#737373] leading-relaxed">
                    {description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#E5E5E5]/80 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#737373] group-hover:text-[#0A0A0A] transition-colors duration-300">
                    {spec}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-4 group-hover:w-8 h-[1.5px] bg-[#0A0A0A]/25 group-hover:bg-[#0A0A0A] rounded-full transition-all duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Category Cards */}
      <section className="bg-[#FAFAFA] py-16 sm:py-24 border-b border-[#E5E5E5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                  Categories
                </h2>
              </div>

              <button
                type="button"
                onClick={onServicesClick}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-[#0A0A0A] bg-white hover:bg-[#F5F5F5] border border-[#0A0A0A] rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              >
                <span>View all services</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_CATEGORIES.map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20, scale: 0.97, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.78,
                  delay: index * 0.06,
                  ease: [0.19, 1, 0.22, 1],
                }}
                whileHover={{
                  y: -4,
                  transition: { type: 'spring', stiffness: 280, damping: 22 },
                }}
              >
                <button
                  type="button"
                  onClick={onServicesClick}
                  className="group relative w-full h-full text-left bg-white border border-[#E5E5E5] hover:border-[#0A0A0A] rounded-[16px] p-6 sm:p-7 overflow-hidden transition-colors duration-200 cursor-pointer flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#0A0A0A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  />
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                    {category}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#0A0A0A]/25 group-hover:bg-[#0A0A0A] group-hover:scale-125 transition-all duration-300 shrink-0"
                  />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why our quality stands out */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#E5E5E5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-[#737373] mb-2">
                Craftsmanship Standards
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                Why Our Quality Stands Out on Every Page
              </h2>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                Great books feel effortless in a reader&apos;s hands. We focus on the details that shape how your edition looks, opens, and lasts.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {QUALITY_PILLARS.map(({ title, description }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24, scale: 0.97, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.05,
                  ease: [0.19, 1, 0.22, 1],
                }}
                whileHover={{
                  y: -5,
                  transition: { type: 'spring', stiffness: 280, damping: 22 },
                }}
                className="group relative h-full bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#0A0A0A] rounded-[20px] p-7 overflow-hidden transition-colors duration-300 will-change-[transform,opacity,filter]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#0A0A0A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
                <h3 className="text-xl sm:text-[22px] font-semibold leading-snug tracking-[-0.03em] text-[#0A0A0A] transition-transform duration-300 group-hover:translate-x-0.5">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm text-[#737373] leading-relaxed">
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
      <FaqSection onContactClick={onContactClick} />

      {/* 7. Final CTA banner */}
      <section className="bg-[#FAFAFA] py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="bg-[#0A0A0A] text-white rounded-[24px] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-white [text-wrap:balance]">
                  Ready to print your book?
                </h2>
                <p className="mt-3 text-base text-white/75 leading-relaxed">
                  Request a physical Sample Pack to inspect paper stocks and bindings in person, or contact our team for a free file check and itemized quote.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onSampleClick}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-[#0A0A0A] bg-white hover:bg-white/90 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PackageCheck className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Order a Sample Pack</span>
                </button>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-transparent hover:bg-white/10 border border-white/30 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
