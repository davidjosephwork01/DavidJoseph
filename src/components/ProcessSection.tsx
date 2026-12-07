import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface ProcessSectionProps {
  onContactClick: () => void;
}

export function ProcessSection({ onContactClick }: ProcessSectionProps) {
  return (
    <section id="process" className="bg-white py-16 sm:py-24 border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#737373] mb-2">
                How It Works
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                From Print-Ready Files to Worldwide Delivery in 5 Clear Steps
              </h2>
              <p className="mt-3 text-base text-[#737373] leading-relaxed">
                A clear, quality-led workflow from start to finish. We handle free prepress file checks, proofing, batch inspection, protective packing, and tracked worldwide delivery.
              </p>
            </div>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </FadeIn>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.stepNumber} className="flex">
              <FadeIn delay={index * 0.06} className="w-full">
                <div className="h-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-medium text-white bg-[#0A0A0A] px-2.5 py-1 rounded-full tabular-nums">
                        {step.stepNumber}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#737373] leading-relaxed">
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
