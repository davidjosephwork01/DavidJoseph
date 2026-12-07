import { ArrowRight } from 'lucide-react';
import { BRAND_NAME, IMAGES } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onContactClick: () => void;
}

const FACILITY_DETAILS = [
  {
    title: 'Careful Prepress & File Check',
    detail: 'Every manuscript and cover file is reviewed for bleed, spine sizing, margins, and image resolution prior to press.',
  },
  {
    title: 'Precision Printing & Color Care',
    detail: 'Consistent ink density and color balance across black-and-white text and full-color covers.',
  },
  {
    title: 'Strong Binding & Finishing',
    detail: 'Durable PUR perfect binding, Smyth-sewn hardcovers, linen wraps, foil stamping, and twin-loop Wire-O.',
  },
  {
    title: 'Inspection & Secure Packing',
    detail: 'Each batch is checked for clean trim and binding integrity, then packed in double-walled cartons for tracked worldwide delivery.',
  },
];

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#FAFAFA] py-12 sm:py-20 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col gap-5 min-w-0">
            <FadeIn className="flex-1 flex">
              <div className="flex-1 rounded-[16px] overflow-hidden border border-[#E5E5E5] bg-white min-h-[260px] w-full">
                <SafeImage
                  src={IMAGES.workshop}
                  alt="Print specialists inspecting freshly printed color sheets at the production table"
                  fallbackTitle="Book Printing & Quality Inspection"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="bg-white border border-[#E5E5E5] rounded-[16px] p-5 flex flex-wrap items-center justify-between gap-4 text-sm">
                <div>
                  <span className="font-semibold text-[#0A0A0A]">Dedicated Press &amp; Bindery Team</span>
                  <p className="text-xs text-[#737373] mt-0.5">
                    Quality-First Printing · Tracked Worldwide Delivery
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center min-w-0">
            <FadeIn delay={0.04}>
              <p className="text-sm font-medium text-[#737373] mb-2">
                About {BRAND_NAME}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance]">
                Craftsmanship Built for Authors, Publishers &amp; Brands Worldwide
              </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="mt-4 text-base text-[#737373] leading-relaxed">
                <strong className="font-semibold text-[#0A0A0A]">{BRAND_NAME}</strong> is a dedicated book and custom notebook printing service serving authors, independent publishers, educators, and creative brands worldwide.
              </p>
            </FadeIn>

            <FadeIn delay={0.14}>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                <strong className="font-semibold text-[#0A0A0A]">Our Mission:</strong> Deliver the finest possible print quality with careful batch inspection, clear communication at every step, and reliable worldwide shipping.
              </p>
            </FadeIn>

            <FadeIn delay={0.18}>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                <strong className="font-semibold text-[#0A0A0A]">Our Approach:</strong> From reviewing your print-ready PDFs to checking ink consistency, binding strength, and protective export packing, every order receives hands-on care.
              </p>
            </FadeIn>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FACILITY_DETAILS.map((item, index) => (
                <FadeIn key={item.title} delay={0.2 + index * 0.05}>
                  <div className="h-full bg-white border border-[#E5E5E5] rounded-[16px] p-4">
                    <h2 className="text-sm font-semibold tracking-[-0.02em] text-[#0A0A0A]">{item.title}</h2>
                    <p className="mt-1 text-xs text-[#737373] leading-relaxed">{item.detail}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.32}>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
