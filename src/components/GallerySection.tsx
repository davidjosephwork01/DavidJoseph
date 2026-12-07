import { useState } from 'react';
import { PackageCheck, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';

interface GallerySectionProps {
  onSampleClick: () => void;
  onContactClick: () => void;
}

const CATEGORIES = ['All', 'Books', 'Notebooks', 'Workshop'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const SWATCH_CHIPS = [
  { name: 'Cream Book Stock', weight: '50lb–60lb Uncoated', swatch: '#FAFAFA' },
  { name: 'Bright White Offset', weight: '70lb–80lb Fountain-Safe', swatch: '#FFFFFF' },
  { name: 'Satin Art Stock', weight: '90lb–100lb Full Color', swatch: '#F5F5F5' },
  { name: 'Linen Hardcover Wrap', weight: 'Rigid Board + Foil Stamp', swatch: '#0A0A0A' },
];

export function GallerySection({ onSampleClick, onContactClick }: GallerySectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="samples" className="bg-[#FAFAFA] py-16 sm:py-24 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#737373] mb-2">
                Samples &amp; Gallery
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                Finished Books, Custom Notebooks &amp; Press Inspection
              </h2>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                Inspect recent trade paperbacks, cloth-bound hardcovers, lay-flat Wire-O planners, and our quality-control inspection desk before placing an order.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5E5E5] rounded-full">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filter === cat
                        ? 'bg-[#0A0A0A] text-white'
                        : 'text-[#737373] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="bg-white border border-[#E5E5E5] rounded-[16px] overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5] border-b border-[#E5E5E5]">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#737373] mb-1.5">
                  <span className="font-medium text-[#0A0A0A]">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.specs}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#737373] leading-relaxed">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <FadeIn delay={0.08}>
          <div className="mt-10 bg-white border border-[#E5E5E5] rounded-[16px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Feel the Paper &amp; Binding Before You Commit
              </h3>
              <p className="mt-1.5 text-sm text-[#737373] max-w-2xl">
                Our Sample Pack ships worldwide via trusted international courier partners with physical swatches of our cream, bright white, and art paper stocks, plus paperback, hardcover, and Wire-O samples.
              </p>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SWATCH_CHIPS.map((chip) => (
                  <div
                    key={chip.name}
                    className="border border-[#E5E5E5] rounded-[12px] p-3 bg-[#FAFAFA]"
                  >
                    <div
                      className="w-full h-6 rounded border border-[#E5E5E5] mb-2"
                      style={{ backgroundColor: chip.swatch }}
                      aria-hidden="true"
                    />
                    <div className="text-xs font-medium text-[#0A0A0A]">{chip.name}</div>
                    <div className="text-[11px] text-[#737373] mt-0.5">{chip.weight}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={onSampleClick}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-[#0A0A0A] bg-white hover:bg-[#F5F5F5] border border-[#0A0A0A] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PackageCheck className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Request a Sample Pack</span>
              </button>
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
