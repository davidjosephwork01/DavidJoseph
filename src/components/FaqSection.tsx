import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface FaqSectionProps {
  onQuoteClick: () => void;
}

export function FaqSection({ onQuoteClick }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section id="faq" className="bg-[#FAFAFA] py-16 sm:py-24 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#737373] mb-2">
                Frequently Asked Questions
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                Files, Samples, US Shipping, Payments &amp; Quality Guarantees
              </h2>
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
          <div className="bg-white border border-[#E5E5E5] rounded-[16px] divide-y divide-[#E5E5E5] overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0A0A0A]"
                    >
                      <span className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#737373] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0A0A0A]' : ''
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`panel-${item.id}`}
                      className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#737373] leading-relaxed max-w-3xl"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
