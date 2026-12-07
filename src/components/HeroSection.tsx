import { ArrowRight, DollarSign, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { IMAGES } from '../data/printingData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onSampleClick: () => void;
  onServicesClick?: () => void;
}

const BENEFITS = [
  {
    title: 'Affordable Pricing',
    description: 'Save 40–60% on every print run compared to typical US printers.',
    Icon: DollarSign,
  },
  {
    title: 'Quality Checked',
    description: 'Every batch is inspected for crisp ink, clean trim, and sturdy binding.',
    Icon: ShieldCheck,
  },
  {
    title: 'Tracked US Delivery',
    description: 'Door-to-door tracked air shipping to any US address.',
    Icon: Truck,
  },
];

export function HeroSection({ onSampleClick, onServicesClick }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="home" className="bg-white pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch"
        >
          <div className="lg:col-span-6 flex flex-col justify-center py-2 min-w-0">
            <span className="inline-flex items-center self-start px-3.5 py-1.5 text-xs font-medium text-[#0A0A0A] bg-[#F5F5F5] border border-[#E5E5E5] rounded-full mb-5">
              Book printing for US authors and publishers
            </span>

            <h1 className="text-[40px] sm:text-[52px] lg:text-[64px] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance]">
              Premium Book Printing for US Authors and Publishers
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#737373] leading-relaxed max-w-xl">
              Paperbacks, hardcovers and custom notebooks at prices that make sense.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onSampleClick}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <PackageCheck className="w-4 h-4 text-white" strokeWidth={1.5} aria-hidden="true" />
                <span>Order a Sample Pack</span>
              </button>

              {onServicesClick && (
                <button
                  type="button"
                  onClick={onServicesClick}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-[#0A0A0A] bg-white hover:bg-[#F5F5F5] border border-[#0A0A0A] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              )}
            </div>

            <p className="mt-6 text-xs sm:text-sm text-[#737373]">
              Tracked delivery to any US address · Free file check · Samples available
            </p>
          </div>

          <div className="lg:col-span-6 flex min-w-0">
            <div className="w-full rounded-[24px] overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA] min-h-[260px] lg:min-h-[440px]">
              <SafeImage
                src={IMAGES.hero}
                alt="Freshly printed hardcover books, trade paperbacks, and custom linen journals on a printing studio workbench"
                fallbackTitle="Book & Custom Notebook Print Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {BENEFITS.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="bg-white border border-[#E5E5E5] rounded-[16px] p-6"
            >
              <Icon className="w-5 h-5 text-[#0A0A0A] mb-3" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="text-base font-bold tracking-[-0.04em] text-[#0A0A0A]">
                {title}
              </h2>
              <p className="mt-1.5 text-sm text-[#737373] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
