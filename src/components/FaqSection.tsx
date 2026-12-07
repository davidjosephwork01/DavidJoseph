import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface FaqSectionProps {
  onContactClick: () => void;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function FaqSection({ onContactClick }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section id="faq" className="bg-white py-16 sm:py-24 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                FAQ
              </h2>
            </div>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center gap-2.5 h-9 px-11 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </FadeIn>

        <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] divide-y divide-[#E5E5E5] overflow-hidden">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <FadeIn key={item.id} delay={index * 0.04}>
                <div
                  className={`transition-colors duration-300 ${
                    isOpen ? 'bg-white' : 'bg-[#FAFAFA] hover:bg-white/70'
                  }`}
                >
                  <h3>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.996 }}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0A0A0A]"
                    >
                      <span className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                        {item.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.36, ease: SMOOTH_EASE }}
                        className="inline-flex shrink-0"
                        aria-hidden="true"
                      >
                        <ChevronDown
                          className={`w-5 h-5 transition-colors duration-200 ${
                            isOpen ? 'text-[#0A0A0A]' : 'text-[#737373]'
                          }`}
                          strokeWidth={1.5}
                        />
                      </motion.span>
                    </motion.button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`content-${item.id}`}
                        id={`panel-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: SMOOTH_EASE }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ opacity: 0, y: -6, filter: 'blur(8px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -4, filter: 'blur(4px)' }}
                          transition={{ duration: 0.38, ease: SMOOTH_EASE }}
                          className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#737373] leading-relaxed max-w-3xl"
                        >
                          {item.answer}
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
