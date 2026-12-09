import { Fragment } from 'react';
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
      <div className="bg-white pt-10 pb-8 sm:pt-16 sm:pb-12 border-b border-[#E5E5E5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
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

      {/* Alternating White / Grey Category Sections with Flush Sharp Cards */}
      <div>
        {SERVICE_CATEGORIES.map((category, categoryIndex) => {
          const isGrey = categoryIndex % 2 === 1;
          const nextIsGrey = (categoryIndex + 1) % 2 === 1;
          const hasNext = categoryIndex < SERVICE_CATEGORIES.length - 1;
          const categoryServices = PRINT_SERVICES.filter(
            (service) => service.category === category
          );

          return (
            <Fragment key={category}>
              <div
                className={`pt-8 pb-0 sm:pt-12 sm:pb-0 ${
                  isGrey ? 'bg-[#F2F2F2]' : 'bg-white'
                } text-[#0A0A0A]`}
              >
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                  <FadeIn>
                    <div className="pb-5 sm:pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.04em] leading-[1.02] text-[#0A0A0A] [text-wrap:balance]">
                        {category}
                      </h2>

                      <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#737373] shrink-0">
                        {categoryServices.length} Services
                      </span>
                    </div>
                  </FadeIn>
                </div>

                {/* Edge-to-Edge Sharp Cards with Zero Outer Corner Padding and Zero Inter-Card Spacing */}
                <div
                  className={`w-full space-y-0 border-t ${
                    isGrey ? 'border-[#D4D4D4]' : 'border-[#E5E5E5]'
                  }`}
                >
                  {categoryServices.map((service, itemIndex) => {
                    const imageOnRight = itemIndex % 2 === 0;

                    return (
                      <motion.button
                        key={service.id}
                        type="button"
                        onClick={() => onContactClick(service)}
                        initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{
                          duration: 0.72,
                          delay: Math.min(itemIndex * 0.04, 0.16),
                          ease: SMOOTH_EASE,
                        }}
                        className={`group w-full grid grid-cols-12 items-stretch gap-0 rounded-none border-b ${
                          isGrey ? 'border-[#D4D4D4]' : 'border-[#E5E5E5]'
                        } cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A] will-change-[transform,opacity,filter]`}
                      >
                        <div
                          className={`col-span-5 flex flex-col justify-center px-4 sm:px-10 lg:px-16 py-5 sm:py-8 ${
                            imageOnRight
                              ? 'order-1 text-right'
                              : 'order-2 text-left'
                          }`}
                        >
                          <h3
                            className={`text-lg sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] leading-[1.12] text-[#0A0A0A] [text-wrap:balance] transition-transform duration-300 ${
                              imageOnRight
                                ? 'group-hover:-translate-x-1.5'
                                : 'group-hover:translate-x-1.5'
                            }`}
                          >
                            {service.title}
                          </h3>
                          <p
                            className={`mt-1 sm:mt-2 text-xs sm:text-base text-[#737373] leading-snug sm:leading-relaxed transition-transform duration-300 ${
                              imageOnRight
                                ? 'group-hover:-translate-x-1.5'
                                : 'group-hover:translate-x-1.5'
                            }`}
                          >
                            {service.shortDescription}
                          </p>
                        </div>

                        <div
                          className={`col-span-7 ${
                            imageOnRight ? 'order-2' : 'order-1'
                          }`}
                        >
                          <div
                            className={`aspect-[4/3] w-full h-full rounded-none overflow-hidden ${
                              isGrey ? 'bg-white' : 'bg-[#F5F5F5]'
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

              {hasNext && (
                <div
                  aria-hidden="true"
                  className={`h-12 sm:h-16 w-full pointer-events-none ${
                    !isGrey && nextIsGrey
                      ? 'bg-[linear-gradient(180deg,#FFFFFF_0%,#F8F8F8_48%,#F2F2F2_100%)]'
                      : 'bg-[linear-gradient(180deg,#F2F2F2_0%,#F8F8F8_52%,#FFFFFF_100%)]'
                  }`}
                />
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
