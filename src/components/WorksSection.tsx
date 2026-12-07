import { ArrowRight } from 'lucide-react';
import { OUR_WORKS } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';

interface WorksSectionProps {
  onContactClick: () => void;
}

export function WorksSection({ onContactClick }: WorksSectionProps) {
  return (
    <section id="works" className="bg-[#FAFAFA] py-10 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance]">
                Our Works
              </h1>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                A look at finished books, notebooks, diaries, calendars, worksheets, and printed cards inspected for clean ink, accurate trim, and durable binding.
              </p>
            </div>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {OUR_WORKS.map((work, index) => (
            <FadeIn key={work.id} delay={index * 0.025}>
              <article className="h-full bg-white border border-[#E5E5E5] rounded-[16px] overflow-hidden flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5] border-b border-[#E5E5E5]">
                  <SafeImage
                    src={work.image}
                    alt={work.imageAlt}
                    fallbackTitle={work.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#737373] mb-1.5">
                      {work.category}
                    </p>
                    <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                      {work.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#737373] leading-relaxed">
                      {work.description}
                    </p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
