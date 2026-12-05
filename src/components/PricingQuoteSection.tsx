import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Book,
  BookOpen,
  Check,
  CheckCircle2,
  FileUp,
  Layers,
  NotebookPen,
  Trash2,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SAMPLE_PRICE_TIERS,
  type BindingOption,
  type InteriorOption,
  type SamplePriceTier,
} from '../data/printingData';
import { FadeIn } from './FadeIn';

export interface QuoteFormState {
  bookSize: string;
  customSize: string;
  pageCount: number;
  quantity: number;
  bindingType: BindingOption;
  interior: InteriorOption;
  shippingCountry: string;
  zipCode: string;
  email: string;
  notes: string;
}

interface PricingQuoteSectionProps {
  formState: QuoteFormState;
  setFormState: React.Dispatch<React.SetStateAction<QuoteFormState>>;
}

const BOOK_SIZES = [
  '5" x 8"',
  '5.5" x 8.5"',
  '6" x 9"',
  '8.5" x 11"',
  '5.8" x 8.3" (A5)',
  'Custom Size',
];

const BINDING_CARDS: {
  value: BindingOption;
  shortLabel: string;
  meta: string;
  Icon: typeof Book;
}[] = [
  {
    value: 'Paperback (Perfect Bound)',
    shortLabel: 'Paperback',
    meta: 'PUR Perfect Bound · MOQ 100',
    Icon: BookOpen,
  },
  {
    value: 'Hardcover (Casewrap)',
    shortLabel: 'Casewrap Hardcover',
    meta: 'Smyth-Sewn · MOQ 100',
    Icon: Book,
  },
  {
    value: 'Hardcover (Linen + Dust Jacket)',
    shortLabel: 'Linen + Jacket',
    meta: 'Cloth & Foil · MOQ 100',
    Icon: Layers,
  },
  {
    value: 'Spiral / Wire-O Notebook',
    shortLabel: 'Wire-O Notebook',
    meta: 'Twin-Loop Metal · MOQ 150',
    Icon: NotebookPen,
  },
  {
    value: 'Custom Journal (Smyth-Sewn)',
    shortLabel: 'Custom Journal',
    meta: 'Lay-Flat + Band · MOQ 200',
    Icon: NotebookPen,
  },
];

const INTERIOR_CARDS: {
  value: InteriorOption;
  detail: string;
}[] = [
  { value: 'Black & White', detail: 'Crisp grayscale on cream or white' },
  { value: 'Standard Color', detail: 'Charts, planners & light graphics' },
  { value: 'Premium Color', detail: 'Full photography & art plates' },
];

const QUANTITY_PRESETS = [100, 250, 500, 1000, 2500];

export function PricingQuoteSection({ formState, setFormState }: PricingQuoteSectionProps) {
  const [selectedFile, setSelectedFile] = useState<{ name: string; sizeLabel: string } | null>(null);
  const [formError, setFormError] = useState<string>('');
  const [activeTierId, setActiveTierId] = useState<string>('tier-pb-500');
  const [submittedQuote, setSubmittedQuote] = useState<{
    referenceId: string;
    email: string;
    summary: string;
  } | null>(null);

  const estimate = useMemo(() => {
    const qty = Math.max(50, Number(formState.quantity) || 100);
    const pages = Math.max(24, Number(formState.pageCount) || 160);

    const perPageRate =
      formState.interior === 'Black & White'
        ? 0.0048
        : formState.interior === 'Standard Color'
          ? 0.0155
          : 0.0235;

    const sizeMultiplier =
      formState.bookSize === '8.5" x 11"' ? 1.28 : formState.bookSize === '5" x 8"' ? 0.92 : 1.0;

    const bindingBase =
      formState.bindingType === 'Paperback (Perfect Bound)'
        ? 0.72
        : formState.bindingType === 'Hardcover (Casewrap)'
          ? 2.25
          : formState.bindingType === 'Hardcover (Linen + Dust Jacket)'
            ? 2.95
            : formState.bindingType === 'Spiral / Wire-O Notebook'
              ? 1.15
              : 1.85;

    const volumeFactor =
      qty >= 2000 ? 0.72 : qty >= 1000 ? 0.82 : qty >= 500 ? 0.95 : qty >= 250 ? 1.08 : 1.26;

    const unitEst = (bindingBase + pages * perPageRate * sizeMultiplier) * volumeFactor;
    const lowUnit = Math.max(0.85, unitEst * 0.92);
    const highUnit = unitEst * 1.12;
    const totalLow = Math.round(lowUnit * qty);
    const totalHigh = Math.round(highUnit * qty);

    return {
      lowUnit: lowUnit.toFixed(2),
      highUnit: highUnit.toFixed(2),
      totalLow: totalLow.toLocaleString('en-US'),
      totalHigh: totalHigh.toLocaleString('en-US'),
    };
  }, [formState]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const mb = file.size / (1024 * 1024);
    const sizeLabel = mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    setSelectedFile({ name: file.name, sizeLabel });
  };

  const handleApplyTier = (tier: SamplePriceTier) => {
    setActiveTierId(tier.id);
    setFormState((prev) => ({
      ...prev,
      bookSize: tier.size,
      pageCount: tier.pages,
      quantity: tier.quantity,
      bindingType: tier.binding,
      interior: tier.interior,
      shippingCountry: 'United States',
    }));
    setSubmittedQuote(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email.trim())) {
      setFormError('Please enter a valid email address so we can send your 24-hour quote.');
      return;
    }

    const usZipRegex = /^\d{5}$/;
    if (!usZipRegex.test(formState.zipCode.trim())) {
      setFormError('Please enter a valid 5-digit US ZIP code (for example, 78701).');
      return;
    }

    if (formState.quantity < 50) {
      setFormError('Minimum inquiry quantity is 50 copies (standard offset MOQ is 100 copies).');
      return;
    }

    const sizeText =
      formState.bookSize === 'Custom Size' && formState.customSize.trim()
        ? formState.customSize.trim()
        : formState.bookSize;

    const refCode = `QT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedQuote({
      referenceId: refCode,
      email: formState.email.trim(),
      summary: `${formState.quantity} copies · ${sizeText} · ${formState.pageCount} pages · ${formState.bindingType} (${formState.interior}) to United States ${formState.zipCode.trim()}`,
    });
  };

  const displaySize =
    formState.bookSize === 'Custom Size' && formState.customSize.trim()
      ? formState.customSize.trim()
      : formState.bookSize;

  return (
    <section id="quote" className="bg-white py-12 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="inline-flex items-center px-3.5 py-1.5 text-xs font-medium text-[#0A0A0A] bg-[#F5F5F5] border border-[#E5E5E5] rounded-full mb-4">
              Pricing &amp; Instant Quote Calculator
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance]">
              Configure Your Print Run &amp; Estimate Costs in USD
            </h2>
            <p className="mt-3 text-base text-[#737373] leading-relaxed">
              Pick your binding, trim size, page count, and quantity below for an instant ballpark—or submit for a formal 24-hour quote including tracked DHL or FedEx delivery to your US ZIP code.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Step-by-step Configurator */}
            <div className="lg:col-span-7 min-w-0">
              {submittedQuote ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold tracking-[-0.03em] text-[#0A0A0A]">
                        Quote Request Received ({submittedQuote.referenceId})
                      </h3>
                      <p className="mt-2 text-sm text-[#737373] leading-relaxed">
                        Thank you. Our team will email a complete itemized USD quote (printing + tracked US delivery) to{' '}
                        <span className="font-semibold text-[#0A0A0A] break-all">{submittedQuote.email}</span> within 24 hours.
                      </p>
                      <p className="mt-4 p-4 bg-white border border-[#E5E5E5] rounded-[12px] text-xs sm:text-sm text-[#0A0A0A] break-words">
                        {submittedQuote.summary}
                      </p>
                      {selectedFile && (
                        <p className="mt-2.5 text-xs text-[#737373]">
                          Attached spec file: <span className="font-medium text-[#0A0A0A]">{selectedFile.name}</span> ({selectedFile.sizeLabel})
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => setSubmittedQuote(null)}
                        className="mt-6 inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors cursor-pointer"
                      >
                        Calculate Another Specification
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form
                  id="quote-calculator-form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {/* Step 01: Binding Format */}
                  <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-medium text-[#737373] tabular-nums">01 · Format &amp; Binding</span>
                      <span className="text-xs font-medium text-[#0A0A0A]">{formState.bindingType}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {BINDING_CARDS.map(({ value, shortLabel, meta, Icon }) => {
                        const isSelected = formState.bindingType === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => {
                              setActiveTierId('');
                              setFormState({ ...formState, bindingType: value });
                            }}
                            className={`text-left p-3.5 rounded-[12px] border transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                              isSelected
                                ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                                : 'bg-white text-[#0A0A0A] border-[#E5E5E5] hover:border-[#0A0A0A]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <Icon
                                className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#0A0A0A]'}`}
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                              {isSelected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={1.5} aria-hidden="true" />}
                            </div>
                            <div>
                              <div className="text-xs sm:text-sm font-semibold leading-snug">
                                {shortLabel}
                              </div>
                              <div
                                className={`text-[11px] mt-0.5 ${
                                  isSelected ? 'text-[#E5E5E5]' : 'text-[#737373]'
                                }`}
                              >
                                {meta}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 02: Trim Size & Interior Ink */}
                  <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-5 sm:p-6 space-y-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-medium text-[#737373] tabular-nums">02 · Trim Size (Inches)</span>
                        <span className="text-xs font-medium text-[#0A0A0A]">{displaySize}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {BOOK_SIZES.map((sz) => {
                          const isSelected = formState.bookSize === sz;
                          return (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => {
                                setActiveTierId('');
                                setFormState({ ...formState, bookSize: sz });
                              }}
                              className={`h-9 px-4 text-xs sm:text-sm font-medium rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                                isSelected
                                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                                  : 'bg-white text-[#0A0A0A] border-[#E5E5E5] hover:border-[#0A0A0A]'
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>

                      {formState.bookSize === 'Custom Size' && (
                        <div className="mt-3">
                          <label htmlFor="quote-custom-size" className="block text-xs font-medium text-[#0A0A0A] mb-1.5">
                            Custom Trim Dimensions (inches)
                          </label>
                          <input
                            id="quote-custom-size"
                            type="text"
                            placeholder='e.g. 7.5" x 9.25"'
                            value={formState.customSize}
                            onChange={(e) => setFormState({ ...formState, customSize: e.target.value })}
                            className="w-full h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                          />
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#E5E5E5]">
                      <span className="block text-xs font-medium text-[#737373] mb-3">
                        Interior Print Ink
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {INTERIOR_CARDS.map((opt) => {
                          const isSelected = formState.interior === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                setActiveTierId('');
                                setFormState({ ...formState, interior: opt.value });
                              }}
                              className={`text-left p-3.5 rounded-[12px] border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                                  : 'bg-white text-[#0A0A0A] border-[#E5E5E5] hover:border-[#0A0A0A]'
                              }`}
                            >
                              <div className="text-xs sm:text-sm font-semibold">{opt.value}</div>
                              <div
                                className={`text-[11px] mt-0.5 ${
                                  isSelected ? 'text-[#E5E5E5]' : 'text-[#737373]'
                                }`}
                              >
                                {opt.detail}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Step 03: Pages & Quantity */}
                  <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-5 sm:p-6 space-y-5">
                    <span className="block text-xs font-medium text-[#737373] tabular-nums">
                      03 · Page Count &amp; Run Quantity
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <label htmlFor="quote-pages" className="text-sm font-medium text-[#0A0A0A]">
                            Page Count
                          </label>
                          <span className="text-xs text-[#737373] tabular-nums">24–800 pages</span>
                        </div>
                        <input
                          id="quote-pages"
                          type="number"
                          min={24}
                          max={1200}
                          step={4}
                          value={formState.pageCount}
                          onChange={(e) => {
                            setActiveTierId('');
                            setFormState({ ...formState, pageCount: Math.max(1, Number(e.target.value)) });
                          }}
                          className="w-full h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm tabular-nums text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                        />
                        <input
                          type="range"
                          aria-label="Page count slider"
                          min={24}
                          max={800}
                          step={4}
                          value={Math.min(800, Math.max(24, formState.pageCount))}
                          onChange={(e) => {
                            setActiveTierId('');
                            setFormState({ ...formState, pageCount: Number(e.target.value) });
                          }}
                          className="w-full mt-3 accent-[#0A0A0A] cursor-pointer"
                        />
                        <div className="flex justify-between text-[11px] text-[#737373] tabular-nums mt-1">
                          <span>24p</span>
                          <span>200p</span>
                          <span>400p</span>
                          <span>800p</span>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <label htmlFor="quote-qty" className="text-sm font-medium text-[#0A0A0A]">
                            Quantity (Copies)
                          </label>
                          <span className="text-xs text-[#737373] tabular-nums">MOQ 100</span>
                        </div>
                        <input
                          id="quote-qty"
                          type="number"
                          min={50}
                          max={50000}
                          step={50}
                          value={formState.quantity}
                          onChange={(e) => {
                            setActiveTierId('');
                            setFormState({ ...formState, quantity: Math.max(1, Number(e.target.value)) });
                          }}
                          className="w-full h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm tabular-nums text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                        />
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {QUANTITY_PRESETS.map((preset) => {
                            const isSelected = formState.quantity === preset;
                            return (
                              <button
                                key={preset}
                                type="button"
                                onClick={() => {
                                  setActiveTierId('');
                                  setFormState({ ...formState, quantity: preset });
                                }}
                                className={`h-8 px-3 text-xs font-medium rounded-full border transition-colors tabular-nums cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                                    : 'bg-white text-[#737373] border-[#E5E5E5] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                                }`}
                              >
                                {preset.toLocaleString('en-US')}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 04: US Shipping & Contact */}
                  <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-5 sm:p-6 space-y-5">
                    <span className="block text-xs font-medium text-[#737373] tabular-nums">
                      04 · US Shipping &amp; Optional Print File
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quote-country" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
                          Shipping Country
                        </label>
                        <input
                          id="quote-country"
                          type="text"
                          value="United States"
                          readOnly
                          aria-readonly="true"
                          className="w-full h-11 px-3.5 bg-[#F5F5F5] border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] cursor-not-allowed focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="quote-zip" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
                          US Delivery ZIP Code
                        </label>
                        <input
                          id="quote-zip"
                          type="text"
                          inputMode="numeric"
                          maxLength={5}
                          required
                          placeholder="e.g. 78701"
                          value={formState.zipCode}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              zipCode: e.target.value.replace(/\D/g, '').slice(0, 5),
                            })
                          }
                          className="w-full h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm tabular-nums text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quote-email" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
                          Your Email Address
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                        />
                      </div>

                      <div>
                        <span className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
                          Optional File Upload (PDF / Spec)
                        </span>
                        {selectedFile ? (
                          <div className="h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] flex items-center justify-between gap-2 text-sm">
                            <span className="truncate text-[#0A0A0A] font-medium">
                              {selectedFile.name} ({selectedFile.sizeLabel})
                            </span>
                            <button
                              type="button"
                              onClick={() => setSelectedFile(null)}
                              aria-label="Remove uploaded file"
                              className="text-[#737373] hover:text-[#0A0A0A] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        ) : (
                          <label className="h-11 px-3.5 bg-white border border-dashed border-[#737373] hover:border-[#0A0A0A] rounded-[12px] flex items-center gap-2 text-sm text-[#737373] cursor-pointer transition-colors">
                            <FileUp className="w-4 h-4 text-[#0A0A0A] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                            <span className="truncate">Attach PDF or cover spec</span>
                            <input
                              type="file"
                              accept=".pdf,.zip,.ai,.indd,.png,.jpg"
                              onChange={handleFileChange}
                              className="sr-only"
                            />
                          </label>
                        )}
                      </div>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 text-sm font-medium text-[#0A0A0A] bg-[#F5F5F5] border border-[#0A0A0A] rounded-[12px] px-4 py-3"
                      >
                        <AlertCircle className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="lg:hidden pt-1">
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors cursor-pointer"
                      >
                        <span>Get a Free Quote</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Sticky Live Receipt + Sample Price Tiers */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24 min-w-0">
              {/* Live Quote Summary Receipt */}
              <div className="bg-[#0A0A0A] text-white rounded-[16px] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                  <span className="text-xs font-medium text-[#E5E5E5]">Live Estimate</span>
                  <span className="text-xs font-medium text-[#E5E5E5]">USD · Indicative</span>
                </div>

                <div className="py-5 border-b border-white/15">
                  <div className="text-xs text-[#E5E5E5]/80">Estimated Per-Copy Cost</div>
                  <div className="mt-1 text-3xl sm:text-4xl font-bold tracking-[-0.04em] tabular-nums text-white">
                    ${estimate.lowUnit} – ${estimate.highUnit}
                    <span className="text-sm font-normal text-[#E5E5E5] ml-1.5">/ copy</span>
                  </div>
                </div>

                <dl className="py-5 space-y-2.5 text-sm border-b border-white/15">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#E5E5E5]/75">Format</dt>
                    <dd className="font-medium text-white text-right truncate">{formState.bindingType}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#E5E5E5]/75">Trim &amp; Pages</dt>
                    <dd className="font-medium text-white tabular-nums text-right">
                      {displaySize} · {formState.pageCount}p
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#E5E5E5]/75">Interior Ink</dt>
                    <dd className="font-medium text-white text-right">{formState.interior}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#E5E5E5]/75">Run Quantity</dt>
                    <dd className="font-medium text-white tabular-nums text-right">
                      {formState.quantity.toLocaleString('en-US')} copies
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 pt-2 border-t border-white/10">
                    <dt className="text-[#E5E5E5]/75">Est. Run Subtotal</dt>
                    <dd className="font-semibold text-white tabular-nums text-right">
                      ${estimate.totalLow} – ${estimate.totalHigh}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#E5E5E5]/75">US Delivery</dt>
                    <dd className="font-medium text-white text-right">Tracked DHL / FedEx</dd>
                  </div>
                </dl>

                {!submittedQuote && (
                  <div className="pt-5">
                    <button
                      type="submit"
                      form="quote-calculator-form"
                      className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-[#0A0A0A] bg-white hover:bg-[#F5F5F5] rounded-full transition-colors cursor-pointer"
                    >
                      <span>Get a Free Quote</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <p className="mt-3 text-[11px] text-[#E5E5E5]/70 text-center">
                      40–60% lower cost than typical US printers · Reply in 24h
                    </p>
                  </div>
                )}
              </div>

              {/* Sample Price Table in USD */}
              <div className="bg-white border border-[#E5E5E5] rounded-[16px] overflow-hidden">
                <div className="px-5 py-4 bg-[#FAFAFA] border-b border-[#E5E5E5]">
                  <h3 className="text-base font-bold tracking-[-0.03em] text-[#0A0A0A]">
                    Sample Price Table (USD)
                  </h3>
                  <p className="mt-0.5 text-xs text-[#737373]">
                    Click any tier to load those exact specs into the calculator.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E5E5E5] text-xs font-medium text-[#737373] bg-white">
                        <th className="py-2.5 pl-5 pr-2">Specification</th>
                        <th className="py-2.5 px-2 text-right">Qty</th>
                        <th className="py-2.5 pl-2 pr-5 text-right">Unit (Est.)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5E5] text-sm">
                      {SAMPLE_PRICE_TIERS.map((tier) => {
                        const isActive = activeTierId === tier.id;
                        return (
                          <tr
                            key={tier.id}
                            onClick={() => handleApplyTier(tier)}
                            className={`transition-colors cursor-pointer ${
                              isActive ? 'bg-[#F5F5F5]' : 'hover:bg-[#FAFAFA]'
                            }`}
                          >
                            <td className="py-3 pl-5 pr-2">
                              <div className="font-medium text-[#0A0A0A] flex items-center gap-1.5">
                                {isActive && (
                                  <Check className="w-3.5 h-3.5 text-[#0A0A0A] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                                )}
                                <span>{tier.product}</span>
                              </div>
                              <div className="text-xs text-[#737373] mt-0.5">
                                {tier.size} · {tier.pages}p · {tier.interior}
                              </div>
                            </td>
                            <td className="py-3 px-2 text-right tabular-nums text-[#737373] text-xs sm:text-sm">
                              {tier.quantity}
                            </td>
                            <td className="py-3 pl-2 pr-5 text-right">
                              <span className="font-semibold tabular-nums text-[#0A0A0A]">
                                {tier.unitPriceUsd}
                              </span>
                              <span className="block text-[11px] tabular-nums text-[#737373]">
                                {tier.estTotalUsd} run
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="px-5 py-3.5 bg-[#FAFAFA] border-t border-[#E5E5E5] text-[11px] text-[#737373] leading-relaxed">
                  <strong className="font-semibold text-[#0A0A0A]">Indicative Pricing:</strong> Estimates reflect standard paper stocks. Formal quotes include exact air freight to your US ZIP code.
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
