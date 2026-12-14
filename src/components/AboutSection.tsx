import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_NAME } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onContactClick: () => void;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const JOURNEY_MILESTONES = [
  {
    step: '01',
    phase: 'Origins & Purpose',
    title: 'Built Around Creators Who Refuse Compromise',
    story:
      `${BRAND_NAME} began with a simple frustration shared by independent authors, design studios, and boutique publishers: achieving museum-grade binding, accurate paper grain, and honest ink density shouldn’t require navigating opaque broker chains or sacrificing consistency on short-to-bulk runs. From day one, we structured our pressroom around direct prepress transparency and tactile craftsmanship.`,
  },
  {
    step: '02',
    phase: 'Prepress & File Care',
    title: 'Every Manuscript Reviewed Line by Line Before Press',
    story:
      'Before a single sheet meets ink, our prepress specialists manually verify spine width calculations, margin safety zones, font embedding, image DPI, and ICC color profiles. Rather than rejecting a file with cryptic automated errors, we work alongside you so every spread prints crisp and properly proportioned on the first run.',
  },
  {
    step: '03',
    phase: 'Paper & Color Calibration',
    title: 'Matched Stocks & Calibrated Ink Curves',
    story:
      'From warm 60# archival cream sheets built for long-form fiction to dense 80# and 100# coated art stocks engineered for photography and illustrated books, every stock is paired with custom press curves. Rich monochrome depth and vibrant full-bleed CMYK color remain uniform from the first copy to the thousandth.',
  },
  {
    step: '04',
    phase: 'Bindery Craft',
    title: 'Engineered to Open Flat and Endure Years of Reading',
    story:
      'In our bindery, signatures are folded along proper paper grain and bound using flexible PUR adhesive, Smyth-sewn thread stitching, twin-loop Wire-O coils, or rigid cloth-wrapped hardcover boards. Each cover is finished in smooth matte, reflective gloss, or tactile soft-touch lamination with clean three-knife trimming.',
  },
  {
    step: '05',
    phase: 'Inspection & Global Reach',
    title: 'Batch-Audited & Shipped Door-to-Door Worldwide',
    story:
      'Finished editions undergo batch inspections for square spines, registration accuracy, and clean cover edges. Orders are then sealed inside moisture-protected double-walled export cartons with corner reinforcement and dispatched via tracked international couriers to authors, schools, retailers, and warehouses across the globe.',
  },
];

const FACILITY_DETAILS = [
  {
    title: 'Hands-On File Check',
    detail:
      'Every manuscript and cover PDF receives a complimentary pre-press inspection for bleed, spine sizing, margins, and resolution.',
  },
  {
    title: 'Color & Ink Discipline',
    detail:
      'Dedicated calibration across Standard B&W, high-density Premium B&W, and saturated full-bleed CMYK color runs.',
  },
  {
    title: 'Archival Bindings',
    detail:
      'PUR perfect binding, Smyth-sewn hardcovers, textured linen wraps, saddle stitch, and custom Wire-O calendars & journals.',
  },
  {
    title: 'Export-Grade Packing',
    detail:
      'Double-walled protective cartons, moisture barriers, and tracked air or sea freight directly to your doorstep or distributor.',
  },
];

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#FFFDF9] py-12 sm:py-20 border-b border-[#E8D5B7]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Editorial Header */}
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C86B28]"
          >
            Our Journey &amp; Craftsmanship
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.06, ease: SMOOTH_EASE }}
            className="mt-3 text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#5B4632] [text-wrap:balance] will-change-[transform,opacity,filter]"
          >
            From First Manuscript to Finished Edition Built for Creators Worldwide
          </motion.h1>

          <FadeIn delay={0.14}>
            <p className="mt-7 sm:mt-9 text-lg sm:text-xl lg:text-[26px] font-normal tracking-[-0.02em] leading-[1.45] text-[#5B4632]">
              {BRAND_NAME} brings together seasoned press operators, prepress specialists, and master bookbinders serving independent authors, publishers, educators, photographers, and creative brands globally. Every project follows a deliberate journey turning raw layouts into enduring physical editions you are proud to put your name on.
            </p>
          </FadeIn>
        </div>

        {/* Full Print Journey Timeline */}
        <div className="mt-14 sm:mt-20 border-t border-[#E8D5B7]">
          <FadeIn delay={0.08}>
            <div className="pt-8 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#C86B28]">
                  Step-by-Step Journey
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                  How Every Edition Travels Through Our Press
                </h2>
              </div>
              <p className="text-base sm:text-lg text-[#7A634C] max-w-md leading-relaxed">
                Five disciplined stages from file verification to global doorstep delivery.
              </p>
            </div>
          </FadeIn>

          <div className="mt-6 divide-y divide-[#E8D5B7] border-y border-[#E8D5B7]">
            {JOURNEY_MILESTONES.map((milestone, index) => (
              <FadeIn key={milestone.step} delay={0.06 + index * 0.04}>
                <div className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-start">
                  <div className="md:col-span-5 flex items-baseline gap-4 sm:gap-5">
                    <span className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#C86B28] tabular-nums">
                      {milestone.step}
                    </span>
                    <div>
                      <span className="block text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#7A634C]">
                        {milestone.phase}
                      </span>
                      <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-[1.25] text-[#5B4632]">
                        {milestone.title}
                      </h3>
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <p className="text-base sm:text-lg lg:text-[19px] text-[#7A634C] leading-[1.7]">
                      {milestone.story}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Supporting Craft Pillars */}
        <div className="mt-14 sm:mt-20">
          <FadeIn delay={0.06}>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#5B4632] mb-10 sm:mb-12">
              Our Production Commitments
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-10 sm:gap-y-12">
            {FACILITY_DETAILS.map((item, index) => (
              <motion.div
                key={item.title}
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
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 pl-5 text-sm sm:text-[15px] text-[#7A634C] leading-[1.55]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Closing Journey CTA */}
        <FadeIn delay={0.18}>
          <div className="mt-14 sm:mt-20 pt-10 sm:pt-12 border-t border-[#E8D5B7] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                Ready to Start Your Next Print Run?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#7A634C] leading-relaxed">
                Share your page count, trim format, and quantity, and our team will guide you from print specs to delivery.
              </p>
            </div>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center gap-2.5 h-11 px-8 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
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
