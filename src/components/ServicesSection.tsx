import { motion } from 'motion/react';
import { PRINT_SERVICES, SERVICE_CATEGORIES, type PrintService } from '../data/printingData';
import { SafeImage } from './SafeImage';
import { FadeIn } from './FadeIn';

interface ServicesSectionProps {
  onContactClick: (service?: PrintService) => void;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesSection({ onContactClick }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-white">
      {/* Page Hero Title */}
      <div className="bg-white pt-12 pb-10 sm:pt-20 sm:pb-16 border-b border-[#E5E5E5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 22, filter: 'blur(16px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.88, ease: SMOOTH_EASE }}
            className="text-[56px] sm:text-[84px] lg:text-[116px] font-medium uppercase leading-[0.94] tracking-[-0.04em] text-[#0A0A0A] will-change-[transform,opacity,filter]"
          >
            Services
          </motion.h1>
        </div>
      </div>

      {/* Alternating Light / Dark Category Sections */}
      <div>
        {SERVICE_CATEGORIES.map((category, categoryIndex) => {
          const isDark = categoryIndex % 2 === 1;
          const categoryServices = PRINT_SERVICES.filter(
            (service) => service.category === category
          );

          return (
            <div
              key={category}
              className={`py-14 sm:py-24 transition-colors ${
                isDark
                  ? 'bg-[#0A0A0A] text-white border-b border-white/15'
                  : 'bg-white text-[#0A0A0A] border-b border-[#E5E5E5]'
              }`}
            >
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                <FadeIn>
                  <h2
                    className={`text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.04] pb-6 sm:pb-8 mb-10 sm:mb-14 border-b [text-wrap:balance] ${
                      isDark
                        ? 'text-white border-white/15'
                        : 'text-[#0A0A0A] border-[#E5E5E5]'
                    }`}
                  >
                    {category}
                  </h2>
                </FadeIn>

                <div className="space-y-8 sm:space-y-12">
                  {categoryServices.map((service, itemIndex) => {
                    const imageOnRight = itemIndex % 2 === 0;

                    return (
                      <motion.button
                        key={service.id}
                        type="button"
                        onClick={() => onContactClick(service)}
                        initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{
                          duration: 0.78,
                          delay: Math.min(itemIndex * 0.05, 0.2),
                          ease: SMOOTH_EASE,
                        }}
                        className={`group w-full grid grid-cols-12 items-center gap-4 sm:gap-8 lg:gap-12 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 rounded-[16px] will-change-[transform,opacity,filter] ${
                          isDark
                            ? 'focus-visible:outline-white'
                            : 'focus-visible:outline-[#0A0A0A]'
                        }`}
                      >
                        <div
                          className={`col-span-5 flex flex-col justify-center ${
                            imageOnRight
                              ? 'order-1 text-left pr-1 sm:pr-4'
                              : 'order-2 text-right pl-1 sm:pl-4'
                          }`}
                        >
                          <h3
                            className={`text-lg sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] leading-[1.12] [text-wrap:balance] transition-transform duration-300 ${
                              imageOnRight
                                ? 'group-hover:translate-x-1.5'
                                : 'group-hover:-translate-x-1.5'
                            } ${isDark ? 'text-white' : 'text-[#0A0A0A]'}`}
                          >
                            {service.title}
                          </h3>
                        </div>

                        <div
                          className={`col-span-7 ${
                            imageOnRight ? 'order-2' : 'order-1'
                          }`}
                        >
                          <div
                            className={`aspect-[4/3] w-full rounded-[16px] sm:rounded-[20px] overflow-hidden border transition-colors duration-300 ${
                              isDark
                                ? 'bg-[#141414] border-white/15 group-hover:border-white'
                                : 'bg-[#F5F5F5] border-[#E5E5E5] group-hover:border-[#0A0A0A]'
                            }`}
                          >
                            <SafeImage
                              src={service.image}
                              alt={service.imageAlt}
                              fallbackTitle={service.title}
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
