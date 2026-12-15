import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PanaflexPreview3D } from './PanaflexPreview3D';
import { useMobileMiniPreviewVisibility } from '../hooks/useMobileMiniPreviewVisibility';

interface PanaflexConfiguratorProps {
  onContactClick: () => void;
}

const PANAFLEX_PRESETS = [
  { id: 'shop-fascia', label: 'Shop Front Fascia', dimensions: '8 × 3 ft (24 sq. ft.)', width: '8', height: '3' },
  { id: 'event-backdrop', label: 'Event Backdrop', dimensions: '10 × 8 ft (80 sq. ft.)', width: '10', height: '8' },
  { id: 'outdoor-hoarding', label: 'Outdoor Hoarding', dimensions: '12 × 6 ft (72 sq. ft.)', width: '12', height: '6' },
  { id: 'standee-banner', label: 'Vertical Standee', dimensions: '2.5 × 6 ft (15 sq. ft.)', width: '2.5', height: '6' },
  { id: 'square-promo', label: 'Square Promo Banner', dimensions: '4 × 4 ft (16 sq. ft.)', width: '4', height: '4' },
  { id: 'custom', label: 'Custom Banner Size', dimensions: 'Enter width & height in feet', width: '', height: '' },
] as const;

const FLEX_MEDIA_TYPES = [
  { id: 'frontlit', label: 'Frontlit Flex (440 GSM)' },
  { id: 'star-flex', label: 'Star Flex (Blackback)' },
  { id: 'backlit', label: 'Backlit Flex (Lightbox)' },
] as const;

const PRINT_INKS = [
  { id: 'eco-solvent', label: 'Eco-Solvent HD' },
  { id: 'uv-weatherproof', label: 'UV Weatherproof' },
] as const;

const EDGE_FINISHES = [
  { id: 'hemming-eyelets', label: 'Hemming & Eyelets' },
  { id: 'pole-pockets', label: 'Pole Pockets' },
  { id: 'clean-trim', label: 'Clean Trim / Roll' },
] as const;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function MediaThumbnail({ id }: { id: string }) {
  if (id === 'star-flex') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <polygon points="24,22 124,14 136,74 36,84" fill="#2B2219" stroke="#5B4632" strokeWidth="1.5" />
        <polygon points="24,22 124,14 128,36 28,44" fill="#C86B28" opacity="0.88" />
        <path d="M108 78 L136 74 L126 52 Z" fill="#5B4632" />
        <line x1="34" y1="62" x2="96" y2="56" stroke="#F5D292" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'backlit') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#3B2E22" />
        <rect x="26" y="16" width="108" height="68" fill="#FFF7E3" stroke="#C86B28" strokeWidth="3" />
        <rect x="34" y="24" width="92" height="52" fill="#FDE6B8" opacity="0.85" />
        <line x1="46" y1="45" x2="114" y2="45" stroke="#C86B28" strokeWidth="4" strokeLinecap="round" />
        <line x1="56" y1="58" x2="104" y2="58" stroke="#5B4632" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
      <rect width="160" height="100" fill="#FBF3E4" />
      <rect x="22" y="18" width="116" height="64" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.5" />
      <polygon points="22,60 138,44 138,82 22,82" fill="#C86B28" opacity="0.9" />
      <line x1="34" y1="36" x2="102" y2="36" stroke="#5B4632" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="34" y1="47" x2="82" y2="47" stroke="#7A634C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function InkThumbnail({ id }: { id: string }) {
  if (id === 'uv-weatherproof') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <circle cx="52" cy="40" r="16" fill="#F5D292" stroke="#C86B28" strokeWidth="2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1={52 + Math.cos((deg * Math.PI) / 180) * 21}
            y1={40 + Math.sin((deg * Math.PI) / 180) * 21}
            x2={52 + Math.cos((deg * Math.PI) / 180) * 26}
            y2={40 + Math.sin((deg * Math.PI) / 180) * 26}
            stroke="#C86B28"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
        <rect x="86" y="24" width="52" height="54" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.5" />
        <rect x="86" y="54" width="52" height="24" fill="#C86B28" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
      <rect width="160" height="100" fill="#FBF3E4" />
      <circle cx="58" cy="50" r="18" fill="#C86B28" opacity="0.88" />
      <circle cx="82" cy="50" r="18" fill="#5B4632" opacity="0.85" />
      <circle cx="104" cy="50" r="18" fill="#F5D292" opacity="0.92" />
    </svg>
  );
}

function FinishThumbnail({ id }: { id: string }) {
  if (id === 'pole-pockets') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="20" y="20" width="120" height="6" rx="3" fill="#7A634C" />
        <rect x="20" y="74" width="120" height="6" rx="3" fill="#7A634C" />
        <rect x="32" y="18" width="96" height="64" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.5" />
        <line x1="32" y1="29" x2="128" y2="29" stroke="#C86B28" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="32" y1="71" x2="128" y2="71" stroke="#C86B28" strokeWidth="1.5" strokeDasharray="4 3" />
      </svg>
    );
  }
  if (id === 'clean-trim') {
    return (
      <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
        <rect width="160" height="100" fill="#FBF3E4" />
        <rect x="28" y="20" width="104" height="60" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.5" />
        <line x1="18" y1="20" x2="142" y2="20" stroke="#C86B28" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="28" y1="12" x2="28" y2="88" stroke="#C86B28" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 100" className="w-full h-full" aria-hidden="true">
      <rect width="160" height="100" fill="#FBF3E4" />
      <rect x="24" y="18" width="112" height="64" fill="#FFFDF9" stroke="#5B4632" strokeWidth="1.5" />
      <rect x="30" y="24" width="100" height="52" fill="none" stroke="#DEC7A3" strokeWidth="1" strokeDasharray="4 3" />
      {[
        [33, 27],
        [80, 27],
        [127, 27],
        [33, 73],
        [80, 73],
        [127, 73],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#FBF3E4" stroke="#C86B28" strokeWidth="2.2" />
      ))}
    </svg>
  );
}

export function PanaflexConfigurator({ onContactClick }: PanaflexConfiguratorProps) {
  const [presetId, setPresetId] = useState<string>('shop-fascia');
  const [widthFt, setWidthFt] = useState<string>('8');
  const [heightFt, setHeightFt] = useState<string>('3');
  const [mediaId, setMediaId] = useState<string>('frontlit');
  const [inkId, setInkId] = useState<string>('uv-weatherproof');
  const [finishId, setFinishId] = useState<string>('hemming-eyelets');
  const [openEstimate, setOpenEstimate] = useState<string | null>(null);
  const [sizeMenuOpen, setSizeMenuOpen] = useState<boolean>(false);

  const sizeDropdownRef = useRef<HTMLDivElement>(null);
  const sectionRootRef = useRef<HTMLDivElement>(null);
  const optionsStartRef = useRef<HTMLDivElement>(null);
  const mainPreviewRef = useRef<HTMLDivElement>(null);

  const showMobileMini = useMobileMiniPreviewVisibility({
    sectionRootRef,
    optionsStartRef,
    mainPreviewRef,
  });

  useEffect(() => {
    if (!sizeMenuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (sizeDropdownRef.current && !sizeDropdownRef.current.contains(event.target as Node)) {
        setSizeMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSizeMenuOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [sizeMenuOpen]);

  const selectedPreset = PANAFLEX_PRESETS.find((p) => p.id === presetId) ?? PANAFLEX_PRESETS[0];
  const selectedMedia = FLEX_MEDIA_TYPES.find((m) => m.id === mediaId) ?? FLEX_MEDIA_TYPES[0];
  const selectedInk = PRINT_INKS.find((i) => i.id === inkId) ?? PRINT_INKS[0];
  const selectedFinish = EDGE_FINISHES.find((f) => f.id === finishId) ?? EDGE_FINISHES[0];

  const parsedW = parseFloat(widthFt);
  const parsedH = parseFloat(heightFt);
  const hasValidDims =
    Number.isFinite(parsedW) &&
    Number.isFinite(parsedH) &&
    parsedW > 0 &&
    parsedH > 0 &&
    parsedW <= 100 &&
    parsedH <= 100;
  const totalSqFt = hasValidDims ? Math.round(parsedW * parsedH * 100) / 100 : null;

  return (
    <div ref={sectionRootRef} className="mt-10 sm:mt-14 pt-10 sm:pt-12 border-t border-[#E8D5B7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Panaflex Workflow Options */}
        <div className="lg:col-span-7 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#5B4632]">
            Panaflex
          </h2>

          {/* 1. Banner Dimensions & Area */}
          <div ref={optionsStartRef} className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632]">
              Banner Dimensions &amp; Area
            </h3>

            <div ref={sizeDropdownRef}>
              <span id="panaflex-size-label" className="block text-xs font-medium text-[#7A634C] mb-1.5">
                Standard Format
              </span>
              <div className="relative">
                <button
                  id="panaflex-size-select"
                  type="button"
                  aria-labelledby="panaflex-size-label"
                  aria-haspopup="listbox"
                  aria-expanded={sizeMenuOpen}
                  onClick={() => setSizeMenuOpen((prev) => !prev)}
                  className={`w-full h-12 pl-4 pr-11 bg-[#FFFDF9] border rounded-none text-[15px] sm:text-base text-left flex items-center justify-between gap-2 transition-colors cursor-pointer focus:outline-none ${
                    sizeMenuOpen ? 'border-[#C86B28]' : 'border-[#DEC7A3] hover:border-[#C86B28]'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-medium text-[#5B4632]">{selectedPreset.label}</span>{' '}
                    <span className="text-[#7A634C] text-sm">({selectedPreset.dimensions})</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 absolute right-3.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${
                      sizeMenuOpen ? 'text-[#C86B28] rotate-180' : 'text-[#5B4632]'
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {sizeMenuOpen && (
                    <motion.div
                      role="listbox"
                      aria-labelledby="panaflex-size-label"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                      className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 bg-[#FFFDF9] border border-[#DEC7A3] rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.12)] max-h-[55vh] overflow-y-auto divide-y divide-[#F0E2CA]"
                    >
                      {PANAFLEX_PRESETS.map((preset) => {
                        const isSelected = preset.id === presetId;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setPresetId(preset.id);
                              if (preset.width && preset.height) {
                                setWidthFt(preset.width);
                                setHeightFt(preset.height);
                              }
                              setSizeMenuOpen(false);
                            }}
                            className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#FBF3E4] text-[#5B4632]'
                                : 'bg-[#FFFDF9] hover:bg-[#FBF3E4]/65 text-[#5B4632]'
                            }`}
                          >
                            <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
                              <span
                                className={`text-[15px] sm:text-base tracking-[-0.01em] ${
                                  isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#5B4632]'
                                }`}
                              >
                                {preset.label}
                              </span>
                              <span className="text-[13px] sm:text-sm text-[#7A634C] tabular-nums">
                                {preset.dimensions}
                              </span>
                            </div>
                            {isSelected && (
                              <Check className="w-4 h-4 text-[#C86B28] shrink-0" strokeWidth={2} aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3.5 items-end">
              <div>
                <label htmlFor="panaflex-width" className="block text-xs font-medium text-[#7A634C] mb-1.5">
                  Width (ft)
                </label>
                <input
                  id="panaflex-width"
                  type="number"
                  min={1}
                  max={100}
                  step="0.5"
                  inputMode="decimal"
                  value={widthFt}
                  onChange={(e) => {
                    setPresetId('custom');
                    setWidthFt(e.target.value);
                  }}
                  className="w-full h-12 px-4 bg-[#FFFDF9] border border-[#DEC7A3] focus:border-[#C86B28] rounded-none text-[15px] sm:text-base text-[#5B4632] tabular-nums focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="panaflex-height" className="block text-xs font-medium text-[#7A634C] mb-1.5">
                  Height (ft)
                </label>
                <input
                  id="panaflex-height"
                  type="number"
                  min={1}
                  max={100}
                  step="0.5"
                  inputMode="decimal"
                  value={heightFt}
                  onChange={(e) => {
                    setPresetId('custom');
                    setHeightFt(e.target.value);
                  }}
                  className="w-full h-12 px-4 bg-[#FFFDF9] border border-[#DEC7A3] focus:border-[#C86B28] rounded-none text-[15px] sm:text-base text-[#5B4632] tabular-nums focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="panaflex-area" className="block text-xs font-medium text-[#7A634C] mb-1.5">
                  Total Print Area
                </label>
                <input
                  id="panaflex-area"
                  type="text"
                  readOnly
                  tabIndex={-1}
                  value={totalSqFt !== null ? `${totalSqFt} sq. ft.` : '—'}
                  className="w-full h-12 px-4 bg-[#F5E7CF] border border-[#E8D5B7] rounded-none text-[15px] sm:text-base text-[#7A634C] tabular-nums cursor-default focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 2. Flex Media Type */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Flex Media Type
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {FLEX_MEDIA_TYPES.map((option) => {
                const isSelected = mediaId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setMediaId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <MediaThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Ink & Print Process */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Ink &amp; Print Process
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {PRINT_INKS.map((option) => {
                const isSelected = inkId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setInkId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <InkThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Edge Finishing & Mounting */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#5B4632] mb-4">
              Edge Finishing &amp; Mounting
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {EDGE_FINISHES.map((option) => {
                const isSelected = finishId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFinishId(option.id)}
                    aria-pressed={isSelected}
                    className={`group p-0 rounded-none overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28] border border-[#E8D5B7] ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-b-[#C86B28] shadow-[inset_0_-2px_0_0_#C86B28]'
                        : 'bg-[#FBF3E4] hover:bg-[#FFFDF9] hover:border-b-[#C86B28]/55'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full rounded-none overflow-hidden bg-[#FBF3E4]">
                      <FinishThumbnail id={option.id} />
                    </div>
                    <span
                      className={`px-3 py-2.5 block text-xs sm:text-sm tracking-[-0.01em] ${
                        isSelected ? 'font-semibold text-[#C86B28]' : 'font-medium text-[#7A634C]'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collapsible Estimate Rows */}
          <div className="border-t border-[#E8D5B7] divide-y divide-[#E8D5B7]">
            <div>
              <button
                type="button"
                onClick={() => setOpenEstimate((prev) => (prev === 'bulk' ? null : 'bulk'))}
                aria-expanded={openEstimate === 'bulk'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#7A634C] hover:text-[#5B4632] transition-colors cursor-pointer"
              >
                <span>Panaflex Production &amp; Finishing Process</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'bulk' ? 'rotate-180 text-[#C86B28]' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <AnimatePresence initial={false}>
                {openEstimate === 'bulk' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-[#7A634C] leading-relaxed">
                      Every Panaflex banner goes through scale &amp; bleed proofing, high-resolution Eco-Solvent or UV outdoor printing, hot-air border welding, and eyelet or pocket finishing before final tension inspection.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenEstimate((prev) => (prev === 'shipping' ? null : 'shipping'))}
                aria-expanded={openEstimate === 'shipping'}
                className="w-full py-4 flex items-center justify-between text-left text-base font-medium text-[#7A634C] hover:text-[#5B4632] transition-colors cursor-pointer"
              >
                <span>Packing &amp; Delivery Estimates</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    openEstimate === 'shipping' ? 'rotate-180 text-[#C86B28]' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <AnimatePresence initial={false}>
                {openEstimate === 'shipping' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-sm text-[#7A634C] leading-relaxed">
                      Banners are interleaved with protective tissue, rolled tightly around rigid cores inside moisture-sealed tubes or export cartons so ink never creases in transit.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Live 3D Preview & Specs Summary */}
        <div
          ref={mainPreviewRef}
          className="lg:col-span-5 lg:sticky lg:top-[max(5.5rem,calc(50vh-17rem))]"
        >
          <div className="bg-[#FBF3E4] border border-[#E8D5B7] rounded-none overflow-hidden">
            <div className="relative aspect-[16/11] w-full rounded-none overflow-hidden bg-[#F5D292]/30 border-b border-[#E8D5B7]">
              <PanaflexPreview3D
                widthFt={hasValidDims ? parsedW : 8}
                heightFt={hasValidDims ? parsedH : 3}
                mediaId={mediaId}
                inkId={inkId}
                finishId={finishId}
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Banner Size
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632] tabular-nums">
                    {hasValidDims ? `${parsedW} × ${parsedH} ft` : '—'}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Total Area
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632] tabular-nums">
                    {totalSqFt !== null ? `${totalSqFt} sq. ft.` : '—'}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Flex Media
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedMedia.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Print Ink
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedInk.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Edge Finish
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">{selectedFinish.label}</div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A634C]">
                    Packing
                  </div>
                  <div className="mt-0.5 font-semibold text-[#5B4632]">Protective Roll Tube</div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[#E8D5B7]">
                <div className="flex items-baseline justify-between gap-3 mb-4">
                  <span className="text-xl font-semibold tracking-[-0.03em] text-[#5B4632]">
                    Coming Soon
                  </span>
                  <span className="text-xs text-[#7A634C]">per Sq. Ft.</span>
                </div>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
                >
                  <span>Request Panaflex Quote</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Floating Mini Preview */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showMobileMini && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                onClick={() =>
                  mainPreviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
                aria-label="Scroll to full Panaflex preview"
                className="lg:hidden fixed bottom-4 right-4 z-30 w-[136px] p-0 bg-[#FFFDF9] border border-[#C86B28]/45 rounded-none shadow-[0_12px_30px_rgba(91,70,50,0.2)] overflow-hidden text-left cursor-pointer"
              >
                <div className="h-[92px] w-full bg-[#F5D292]/30">
                  <PanaflexPreview3D
                    compact
                    widthFt={hasValidDims ? parsedW : 8}
                    heightFt={hasValidDims ? parsedH : 3}
                    mediaId={mediaId}
                    inkId={inkId}
                    finishId={finishId}
                  />
                </div>
                <div className="px-2.5 py-1.5 border-t border-[#E8D5B7] bg-[#FFFDF9] text-center truncate">
                  <span className="text-[11px] font-medium text-[#7A634C]">Price: </span>
                  <span className="text-[11px] font-semibold tracking-[-0.01em] text-[#5B4632]">
                    Soon
                  </span>
                </div>
              </motion.button>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
