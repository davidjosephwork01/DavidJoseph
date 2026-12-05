import { ArrowRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface TestimonialsSectionProps {
  onQuoteClick: () => void;
}

export function TestimonialsSection({ onQuoteClick }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className="bg-white py-16 sm:py-24 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#737373] mb-2">
                Client Reviews
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                Trusted by US Authors, Small Presses &amp; Stationery Sellers
              </h2>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                Sample client review cards showcasing the types of US self-publishers and Etsy sellers we print for every week.
              </p>
            </div>
            <button
              type="button"
              onClick={onQuoteClick}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1 text-[#0A0A0A]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#737373]">Sample Review</span>
                  </div>

                  <blockquote className="text-sm sm:text-base text-[#0A0A0A] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E5E5]">
                  <div className="text-sm font-semibold text-[#0A0A0A]">{item.name}</div>
                  <div className="text-xs text-[#737373] mt-0.5">
                    {item.role} · {item.location}
                  </div>
                  <div className="mt-2.5 text-xs font-medium text-[#0A0A0A] tabular-nums">
                    {item.orderSummary}
                  </div>
                  <div className="text-xs text-[#737373] mt-0.5">
                    {item.outcome}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
