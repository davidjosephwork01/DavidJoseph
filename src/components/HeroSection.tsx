import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCheck,
  Droplets,
  Eye,
  FileCheck2,
  Layers,
  Package,
  PackageCheck,
  Palette,
  Ruler,
  Scissors,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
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
    title: 'Careful File Check',
    description:
      'Every manuscript and cover PDF is checked for bleed, spine alignment, margins, and image resolution before press.',
    Icon: FileCheck2,
  },
  {
    title: 'Quality-Inspected Every Batch',
    description:
      'Production specialists inspect ink density, page registration, and color consistency across the run.',
    Icon: ShieldCheck,
  },
  {
    title: 'Consistent Color & Ink Density',
    description:
      'Calibrated CMYK profiles and clean black ink density keep illustrations, photos, and text uniform across every sheet.',
    Icon: Sparkles,
  },
  {
    title: 'Durable Binding',
    description:
      'Built for repeated handling with clean spines, Smyth-sewn signatures, strong PUR adhesive, and twin-loop Wire-O.',
    Icon: BookOpen,
  },
  {
    title: 'Clean Trim & Edge Precision',
    description:
      'Accurate guillotine cutting and scored cover folds ensure flush edges and crisp alignment on every copy.',
    Icon: Scissors,
  },
  {
    title: 'Worldwide Tracked Delivery',
    description:
      'Moisture-protected export cartons shipped in bulks door-to-door worldwide with reliable international courier partners.',
    Icon: Truck,
  },
];

const QUALITY_PILLARS = [
  {
    title: 'Paper Selection',
    description:
      'Uncoated cream and bright white stocks, low-bleed offset sheets, and coated matte or gloss art papers matched to how your edition will be read and handled.',
    Icon: Layers,
  },
  {
    title: 'Print Clarity',
    description:
      'Sharp black typography, clean fine line art, and smooth tonal gradients with careful ink density control from the first page to the last.',
    Icon: Eye,
  },
  {
    title: 'Color Accuracy',
    description:
      'CMYK calibration and press-side color checks help ensure illustrations, photography, and brand covers stay consistent across every copy.',
    Icon: Palette,
  },
  {
    title: 'Trim Precision',
    description:
      'Clean, square edges and carefully aligned bleed and cover folds keep spines straight and spreads neat across the entire batch.',
    Icon: Ruler,
  },
  {
    title: 'Binding Strength',
    description:
      'From flexible PUR perfect binding to lay-flat Smyth-sewn hardcovers and twin-loop Wire-O coils, every edition is bound to hold up over time.',
    Icon: Award,
  },
  {
    title: 'Careful Packing',
    description:
      'Each bulk order is wrapped, cushioned, and sealed in sturdy double-walled export cartons with corner protection for safe international transit.',
    Icon: Package,
  },
  {
    title: 'Prepress Proofing',
    description:
      'Bleed allowances, spine width calculations, and font embedding are verified prior to production so nothing shifts on press.',
    Icon: CheckCheck,
  },
  {
    title: 'Batch-to-Batch Consistency',
    description:
      'Standardized paper grading and ink checks help repeat bulk runs match your original approved print quality.',
    Icon: ShieldCheck,
  },
  {
    title: 'Moisture-Protected Wrapping',
    description:
      'Inner shrink bundles and protective barrier layers help guard paper and covers from humidity during international bulk transit.',
    Icon: Droplets,
  },
];

export function HeroSection({
  onSampleClick,
  onServicesClick,
  onContactClick,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const smoothEase = [0.22, 1, 0.36, 1] as const;

  return (
    <div id="home">
      {/* 1. Hero + 2. Quality Promise Strip */}
      <section className="bg-white pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-[#E5E5E5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-center text-center pt-4 sm:pt-8">
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 10, filter: 'blur(8px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.04, ease: smoothEase }}
              className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[-0.01em] text-[#0A0A0A] mb-6 sm:mb-8"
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
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 16, filter: 'blur(14px)' }
                  }
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.8,
                    delay: 0.14 + idx * 0.11,
                    ease: smoothEase,
                  }}
                  className="inline-block mr-[0.24em] last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 10, filter: 'blur(8px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.72, delay: 0.34, ease: smoothEase }}
              className="mt-6 sm:mt-8 text-xs sm:text-sm font-medium uppercase tracking-[0.03em] text-[#0A0A0A]/80 leading-relaxed max-w-md mx-auto"
            >
              Story books, magazines, educational books, and more.
            </motion.p>

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 10, filter: 'blur(6px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.44, ease: smoothEase }}
              className="mt-7 flex justify-center"
            >
              <button
                type="button"
                onClick={onServicesClick}
                className="inline-flex items-center justify-center gap-2.5 h-11 px-7 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Explore Services</span>
              </button>
            </motion.div>

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 14, filter: 'blur(8px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.5, ease: smoothEase }}
              className="mt-12 sm:mt-16 w-full rounded-[24px] overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA] aspect-[16/9] max-h-[480px]"
            >
              <SafeImage
                src={IMAGES.hero}
                alt="Finished hardcover books, paperbacks, and custom notebooks on a print studio workbench"
                fallbackTitle="Book & Custom Notebook Print Collection"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* 2. Quality promise strip */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {QUALITY_PROMISES.map(({ title, description, Icon }, index) => (
              <FadeIn key={title} delay={index * 0.05}>
                <div className="h-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-6">
                  <Icon className="w-5 h-5 text-[#0A0A0A] mb-3" strokeWidth={1.5} aria-hidden="true" />
                  <h2 className="text-base font-bold tracking-[-0.03em] text-[#0A0A0A]">
                    {title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#737373] leading-relaxed">
                    {description}
                  </p>
                </div>
              </FadeIn>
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
              <FadeIn key={category} delay={index * 0.04}>
                <button
                  type="button"
                  onClick={onServicesClick}
                  className="group w-full h-full text-left bg-white border border-[#E5E5E5] hover:border-[#0A0A0A] rounded-[16px] p-6 transition-colors duration-150 cursor-pointer flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                    {category}
                  </h3>
                  <ArrowRight
                    className="w-4 h-4 text-[#737373] group-hover:text-[#0A0A0A] transition-colors shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </FadeIn>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {QUALITY_PILLARS.map(({ title, description, Icon }, index) => (
              <FadeIn key={title} delay={index * 0.03}>
                <div className="h-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-6">
                  <Icon className="w-5 h-5 text-[#0A0A0A] mb-3" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-[#737373] leading-relaxed">
                    {description}
                  </p>
                </div>
              </FadeIn>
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
