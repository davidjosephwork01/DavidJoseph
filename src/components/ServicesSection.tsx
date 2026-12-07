import { PRINT_SERVICES, type PrintService } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';

interface ServicesSectionProps {
  onContactClick: (service?: PrintService) => void;
}

export function ServicesSection({ onContactClick }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#FAFAFA] py-10 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance]">
              Services
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRINT_SERVICES.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.03}>
              <button
                type="button"
                onClick={() => onContactClick(service)}
                className="group w-full h-full text-left bg-white border border-[#E5E5E5] hover:border-[#0A0A0A] rounded-[16px] overflow-hidden transition-colors duration-150 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5] border-b border-[#E5E5E5]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold tracking-[-0.03em] text-[#0A0A0A]">
                    {service.title}
                  </h3>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
