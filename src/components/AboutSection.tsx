import { ArrowRight } from 'lucide-react';
import { BRAND_NAME, IMAGES } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onQuoteClick: () => void;
}

const FACILITY_DETAILS = [
  {
    title: 'Multi-Color Offset & Digital Presses',
    detail: 'Calibrated sheet-fed offset presses for crisp black-and-white text and rich CMYK covers.',
  },
  {
    title: 'Dedicated Bindery & Finishing',
    detail: 'In-house PUR perfect binding, Smyth sewing, hardcover casing-in, foil stamping, and Wire-O.',
  },
  {
    title: 'Quality Inspection Desk',
    detail: 'Every print run is spot-checked for trim accuracy, spine alignment, and moisture-safe cartons.',
  },
  {
    title: 'Direct Door-to-Door US Logistics',
    detail: 'Priority air courier rates with DHL Express and FedEx plus full US customs paperwork.',
  },
];

export function AboutSection({ onQuoteClick }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#FAFAFA] py-16 sm:py-24 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col gap-5 min-w-0">
              <div className="flex-1 rounded-[16px] overflow-hidden border border-[#E5E5E5] bg-white min-h-[260px]">
                <SafeImage
                  src={IMAGES.workshop}
                  alt="Press operators inspecting freshly printed color signatures in our commercial print facility"
                  fallbackTitle="Commercial Press & Team Inspection Floor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white border border-[#E5E5E5] rounded-[16px] p-5 flex flex-wrap items-center justify-between gap-4 text-sm">
                <div>
                  <span className="font-semibold text-[#0A0A0A]">Dedicated Press &amp; Bindery Team</span>
                  <p className="text-xs text-[#737373] mt-0.5">
                    Commercial Offset Printing · Tracked US Air Freight
                  </p>
                </div>
                <span className="text-xs font-medium text-[#0A0A0A] tabular-nums">
                  40–60% Lower Unit Cost
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center min-w-0">
              <p className="text-sm font-medium text-[#737373] mb-2">
                About {BRAND_NAME}
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                Craftsmanship Built for Independent US Publishers
              </h2>

              <p className="mt-4 text-base text-[#737373] leading-relaxed">
                <strong className="font-semibold text-[#0A0A0A]">{BRAND_NAME}</strong> operates a dedicated book and stationery printing division serving US clients. Built on years of commercial offset printing and bindery experience, our team helps US authors, self-publishers, small presses, and stationery brands print bookstore-quality editions without inflated domestic costs.
              </p>

              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                <strong className="font-semibold text-[#0A0A0A]">Our Mission:</strong> Make short- and medium-run book and notebook printing transparent, affordable, and stress-free—with honest 24-hour quotes, careful quality checks, and tracked delivery to any US address.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FACILITY_DETAILS.map((item) => (
                  <div key={item.title} className="bg-white border border-[#E5E5E5] rounded-[16px] p-4">
                    <h3 className="text-sm font-semibold text-[#0A0A0A]">{item.title}</h3>
                    <p className="mt-1 text-xs text-[#737373] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onQuoteClick}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
