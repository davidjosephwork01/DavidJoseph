import { useState } from 'react';
import {
  ArrowRight,
  BookCopy,
  BookMarked,
  BookOpen,
  GraduationCap,
  Layers,
  Newspaper,
  NotebookPen,
  Palette,
  Sparkles,
} from 'lucide-react';
import { PRINT_SERVICES, type PrintService, type ServiceIconKey } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface ServicesSectionProps {
  onContactClick: (service?: PrintService) => void;
}

const SERVICE_ICONS: Record<ServiceIconKey, typeof BookOpen> = {
  books: BookOpen,
  booklets: BookCopy,
  children: Sparkles,
  coloring: Palette,
  comics: Layers,
  educational: GraduationCap,
  magazines: Newspaper,
  notebooks: NotebookPen,
  storybook: BookMarked,
};

export function ServicesSection({ onContactClick }: ServicesSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const visibleServices =
    selectedFilter === 'all' || selectedFilter === 'all-print-books'
      ? PRINT_SERVICES
      : PRINT_SERVICES.filter((s) => s.id === selectedFilter);

  return (
    <section id="services" className="bg-[#FAFAFA] py-12 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#737373] mb-2">
                Services
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance]">
                Print Categories for Every Book &amp; Publication
              </h2>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                From trade paperbacks and storybooks to booklets, comics, magazines, and notebooks—built for consistent binding and low unit costs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onContactClick()}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </FadeIn>

        <FadeIn delay={0.04}>
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className={`h-9 px-4 text-xs sm:text-sm font-medium rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                selectedFilter === 'all'
                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                  : 'bg-white text-[#737373] border-[#E5E5E5] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
              }`}
            >
              All Services (9)
            </button>
            {PRINT_SERVICES.map((service) => {
              const isSelected = selectedFilter === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedFilter(service.id)}
                  className={`h-9 px-4 text-xs sm:text-sm font-medium rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-white text-[#737373] border-[#E5E5E5] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                  }`}
                >
                  {service.title}
                </button>
              );
            })}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            return (
              <FadeIn key={service.id} delay={index * 0.03}>
                <article className="h-full bg-white border border-[#E5E5E5] rounded-[16px] p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-10 h-10 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center text-[#0A0A0A]">
                        <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-[#737373] tabular-nums">
                        {service.number} · MOQ {service.moq}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-[-0.03em] text-[#0A0A0A]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#737373] leading-relaxed">
                      {service.subtitle}
                    </p>

                    <dl className="mt-6 pt-5 border-t border-[#E5E5E5] space-y-3 text-xs sm:text-sm">
                      <div>
                        <dt className="font-medium text-[#0A0A0A]">Sizes</dt>
                        <dd className="text-[#737373] mt-0.5">{service.sizes}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-[#0A0A0A]">Paper Options</dt>
                        <dd className="text-[#737373] mt-0.5">{service.papers}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-[#0A0A0A]">Binding</dt>
                        <dd className="text-[#737373] mt-0.5">{service.binding}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5E5E5]">
                    <button
                      type="button"
                      onClick={() => onContactClick(service)}
                      className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                    >
                      <span>Contact Us</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
