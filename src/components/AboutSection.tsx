import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_NAME, IMAGES } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onContactClick: () => void;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const FACILITY_DETAILS = [
  {
    title: 'Careful Prepress & File Check',
    detail:
      'Every manuscript and cover file is reviewed for bleed, spine sizing, margins, and image resolution prior to press.',
  },
  {
    title: 'Precision Printing & Color Care',
    detail:
      'Consistent ink density and color balance across black-and-white text and full-color covers.',
  },
  {
    title: 'Strong Binding & Finishing',
    detail:
      'Durable PUR perfect binding, Smyth-sewn hardcovers, linen wraps, foil stamping, and twin-loop Wire-O.',
  },
  {
    title: 'Inspection & Secure Packing',
    detail:
      'Each batch is checked for clean trim and binding integrity, then packed in double-walled cartons for tracked worldwide delivery.',
  },
];

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-10 sm:py-16 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Top Full-Width Image */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease: SMOOTH_EASE }}
          className="w-full aspect-[16/9] max-h-[540px] rounded-[20px] sm:rounded-[24px] overflow-hidden border border-[#E5E5E5] bg-[#F5F5F5] will-change-[transform,opacity,filter]"
        >
          <SafeImage
            src={IMAGES.workshop}
            alt="Print specialists inspecting freshly printed color sheets at the production table"
            fallbackTitle="Book Printing & Quality Inspection"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Enlarged Heading + Editorial Overview Copy */}
        <div className="mt-12 sm:mt-16 max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.12, ease: SMOOTH_EASE }}
            className="text-4xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#0A0A0A] [text-wrap:balance] will-change-[transform,opacity,filter]"
          >
            Craftsmanship Built for Authors, Publishers &amp; Brands Worldwide
          </motion.h1>

          <FadeIn delay={0.14}>
            <p className="mt-8 sm:mt-10 text-xl sm:text-2xl lg:text-[32px] font-normal tracking-[-0.025em] leading-[1.35] text-[#0A0A0A]">
              {BRAND_NAME} brings together a dedicated press and bindery team serving authors, independent publishers, educators, and creative brands globally. Driven by quality-first printing and hands-on prepress care, we review every print-ready PDF, verify ink consistency and binding durability across every batch, and dispatch securely packed orders with tracked worldwide delivery.
            </p>
          </FadeIn>
        </div>

        {/* Supporting Craft Pillars */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FACILITY_DETAILS.map((item, index) => (
            <FadeIn key={item.title} delay={0.08 + index * 0.05}>
              <div className="h-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-[18px] p-6">
                <h2 className="text-base font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#737373] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Contact Action */}
        <FadeIn delay={0.2}>
          <div className="mt-10 sm:mt-12">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center gap-2.5 h-9 px-11 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
