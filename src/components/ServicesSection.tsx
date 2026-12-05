import { ArrowRight } from 'lucide-react';
import { PRINT_SERVICES, type PrintService } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';

interface ServicesSectionProps {
  onSelectServiceForQuote: (service: PrintService) => void;
  onQuoteClick: () => void;
}

export function ServicesSection({ onSelectServiceForQuote, onQuoteClick }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#FAFAFA] py-12 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#737373] mb-2">
                Print Services
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance]">
                Commercial Book &amp; Custom Notebook Printing
              </h2>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                Built for US self-publishers, independent presses, and Etsy or Amazon stationery sellers looking for consistent binding and low unit costs.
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PRINT_SERVICES.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.05}>
              <article className="h-full bg-white border border-[#E5E5E5] rounded-[16px] overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5] border-b border-[#E5E5E5]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#737373] mb-2">
                      <span className="font-medium tabular-nums">{service.number}</span>
                      <span>MOQ: {service.moq}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#0A0A0A]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#737373] leading-relaxed">
                      {service.subtitle}
                    </p>

                    <dl className="mt-6 pt-5 border-t border-[#E5E5E5] space-y-3 text-sm">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3">
                        <dt className="font-medium text-[#0A0A0A]">Sizes</dt>
                        <dd className="sm:col-span-2 text-[#737373]">{service.sizes}</dd>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3">
                        <dt className="font-medium text-[#0A0A0A]">Paper Options</dt>
                        <dd className="sm:col-span-2 text-[#737373]">{service.papers}</dd>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3">
                        <dt className="font-medium text-[#0A0A0A]">Binding</dt>
                        <dd className="sm:col-span-2 text-[#737373]">{service.binding}</dd>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3">
                        <dt className="font-medium text-[#0A0A0A]">Minimum Order</dt>
                        <dd className="sm:col-span-2 font-medium text-[#0A0A0A] tabular-nums">
                          {service.moq}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service)}
                    className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
