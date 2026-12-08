import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { OUR_WORKS, type WorkItem } from '../data/printingData';
import { SafeImage } from './SafeImage';

interface WorksSectionProps {
  onContactClick: () => void;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

interface WorkCardProps {
  work: WorkItem;
  index: number;
  total: number;
  onContactClick: () => void;
}

function WorkCard({ work, index, total, onContactClick }: WorkCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.25,
  });

  // Strong, clear upward glide inside the clipped rounded frame + 3D depth tilt on scroll
  const imageY = useTransform(smoothProgress, [0, 1], ['13%', '-13%']);
  const imageScale = useTransform(smoothProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);
  const frameRotateX = useTransform(smoothProgress, [0, 0.5, 1], [9, 0, -7]);
  const frameScale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1, 0.96]);

  const isLeftColumn = index % 2 === 0;
  const isLastRow =
    total % 2 === 0 ? index >= total - 2 : index === total - 1;

  return (
    <article
      ref={cardRef}
      className={`p-5 sm:p-8 lg:p-10 border-[#D4D4D4] border-dashed ${
        isLeftColumn ? 'md:border-r' : ''
      } ${!isLastRow ? 'border-b' : ''}`}
    >
      <div className="[perspective:900px]">
        <motion.div
          style={{
            rotateX: frameRotateX,
            scale: frameScale,
          }}
          className="group relative aspect-[16/10] w-full overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[#F5F5F5] border border-[#E5E5E5] shadow-[0_18px_40px_-20px_rgba(10,10,10,0.22)] will-change-transform"
        >
          <motion.div
            style={{
              y: imageY,
              scale: imageScale,
            }}
            className="absolute inset-x-0 -top-[22%] h-[144%] will-change-transform"
          >
            <SafeImage
              src={work.image}
              alt={work.imageAlt}
              fallbackTitle={work.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.65,
          delay: (index % 2) * 0.06,
          ease: SMOOTH_EASE,
        }}
        className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
      >
        <div className="sm:col-span-5">
          <h2 className="text-lg sm:text-[21px] font-medium tracking-[-0.025em] leading-[1.25] text-[#0A0A0A] [text-wrap:balance]">
            {work.title}
          </h2>
        </div>

        <div className="sm:col-span-7">
          <p className="text-sm sm:text-[15px] text-[#525252] leading-relaxed">
            {work.description}
          </p>
          <button
            type="button"
            onClick={onContactClick}
            className="mt-4 inline-block text-xs font-medium text-[#0A0A0A] hover:text-[#737373] transition-colors underline underline-offset-4 decoration-[#D4D4D4] hover:decoration-[#0A0A0A] cursor-pointer"
          >
            Request quote for similar print
          </button>
        </div>
      </motion.div>
    </article>
  );
}

export function WorksSection({ onContactClick }: WorksSectionProps) {
  return (
    <section id="works" className="bg-white">
      {/* Centered Page Hero Title */}
      <div className="bg-white pt-10 pb-8 sm:pt-16 sm:pb-12 border-b border-dashed border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 22, filter: 'blur(16px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.88, ease: SMOOTH_EASE }}
            className="text-[52px] sm:text-[84px] lg:text-[112px] font-medium uppercase leading-[0.94] tracking-[-0.04em] text-[#0A0A0A] will-change-[transform,opacity,filter]"
          >
            Our Works
          </motion.h1>
        </div>
      </div>

      {/* 2-Column Editorial Grid with 3D Scroll-Parallax Rounded Images */}
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {OUR_WORKS.map((work, index) => (
            <WorkCard
              key={work.id}
              work={work}
              index={index}
              total={OUR_WORKS.length}
              onContactClick={onContactClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
