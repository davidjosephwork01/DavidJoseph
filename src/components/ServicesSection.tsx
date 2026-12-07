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
      <div className="bg-white pt-10 pb-6 sm:pt-16 sm:pb-10">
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

      {/* Alternating Light / Dark Category Sections with Smooth Gradient Fade Transitions */}
      <div>
        {SERVICE_CATEGORIES.map((category, categoryIndex) => {
          const isDark = categoryIndex % 2 === 1;
          const nextIsDark = (categoryIndex + 1) % 2 === 1;
          const hasNext = categoryIndex < SERVICE_CATEGORIES.length - 1;
          const categoryServices = PRINT_SERVICES.filter(
            (service) => service.category === category
          );

          return (
            <Fragment key={category}>
              <div
                className={`pt-8 pb-10 sm:pt-12 sm:pb-14 ${
                  isDark ? 'bg-[#0A0A0A] text-white' : 'bg-white text-[#0A0A0A]'
                }`}
              >
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                  <FadeIn>
                    <div
                      className={`pb-5 sm:pb-6 mb-7 sm:mb-9 border-b flex flex-col sm:flex-row sm:items-end justify-between gap-3 ${
                        isDark ? 'border-white/20' : 'border-[#E5E5E5]'
                      }`}
                    >
                      <div>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] border mb-3 ${
                            isDark
                              ? 'border-white/25 text-white/80 bg-white/5'
                              : 'border-[#0A0A0A]/20 text-[#0A0A0A] bg-[#FAFAFA]'
                          }`}
                        >
                          0{categoryIndex + 1} · Category
                        </span>
                        <h2
                          className={`text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.04em] leading-[1.02] [text-wrap:balance] ${
                            isDark ? 'text-white' : 'text-[#0A0A0A]'
                          }`}
                        >
                          {category}
                        </h2>
                      </div>

                      <span
                        className={`text-xs font-medium uppercase tracking-[0.08em] shrink-0 ${
                          isDark ? 'text-white/55' : 'text-[#737373]'
                        }`}
                      >
                        {categoryServices.length} Services
                      </span>
                    </div>
                  </FadeIn>

                  <div className="space-y-4 sm:space-y-5">
                    {categoryServices.map((service, itemIndex) => {
                      const imageOnRight = itemIndex % 2 === 0;

                      return (
                        <motion.button
                          key={service.id}
                          type="button"
                          onClick={() => onContactClick(service)}
                          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          viewport={{ once: true, amount: 0.12 }}
                          transition={{
                            duration: 0.72,
                            delay: Math.min(itemIndex * 0.04, 0.16),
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

              {hasNext && (
                <div
                  aria-hidden="true"
                  className={`h-16 sm:h-24 w-full pointer-events-none ${
                    !isDark && nextIsDark
                      ? 'bg-[linear-gradient(180deg,#FFFFFF_0%,#E5E5E5_26%,#737373_56%,#262626_80%,#0A0A0A_100%)]'
                      : 'bg-[linear-gradient(180deg,#0A0A0A_0%,#262626_20%,#737373_44%,#E5E5E5_74%,#FFFFFF_100%)]'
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
