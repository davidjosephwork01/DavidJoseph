import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface ProcessSectionProps {
  onContactClick: () => void;
}

export function ProcessSection({ onContactClick }: ProcessSectionProps) {
  return (
    <section id="process" className="bg-[#FFFDF9] py-16 sm:py-24 border-b border-[#E8D5B7]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#C86B28] mb-2">
                How It Works
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#5B4632] [text-wrap:balance]">
                From Print-Ready Files to Worldwide Delivery in 5 Clear Steps
              </h2>
              <p className="mt-3 text-base text-[#7A634C] leading-relaxed">
                A clear, quality-led workflow from start to finish. We handle free prepress file checks, proofing, batch inspection, protective packing, and tracked worldwide delivery.
              </p>
            </div>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </FadeIn>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0 border-t border-l border-[#E8D5B7]">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.stepNumber} className="flex">
              <FadeIn delay={index * 0.06} className="w-full">
                <div className="h-full bg-[#FBF3E4] hover:bg-[#FFFDF9] border-r border-b border-[#E8D5B7] rounded-none p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200">
                  <div>
                    <span className="block mb-5 text-sm font-semibold tracking-[0.06em] text-[#C86B28] tabular-nums">
                      {step.stepNumber}
                    </span>
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-[#5B4632]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#7A634C] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
