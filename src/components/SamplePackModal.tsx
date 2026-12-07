import { useState, type FormEvent } from 'react';
import { AlertCircle, X, CheckCircle2, PackageCheck } from 'lucide-react';
import { COUNTRIES } from '../data/printingData';

interface SamplePackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SamplePackModal({ isOpen, onClose }: SamplePackModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState('Paperbacks & Hardcovers');
  const [shippingCountry, setShippingCountry] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!shippingCountry) {
      setError('Please select your destination country.');
      return;
    }
    if (!address.trim()) {
      setError('Please enter your street address.');
      return;
    }
    if (!city.trim()) {
      setError('Please enter your city.');
      return;
    }

    setSubmitted(true);
  };

  const destinationSummary = [city.trim(), stateRegion.trim(), shippingCountry]
    .filter(Boolean)
    .join(', ');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-modal-title"
    >
      <div className="relative w-full max-w-lg bg-white border border-[#E5E5E5] rounded-[16px] overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-6 py-4 bg-[#0A0A0A] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <PackageCheck className="w-5 h-5 text-white" strokeWidth={1.5} aria-hidden="true" />
            <h2 id="sample-modal-title" className="text-base sm:text-lg font-semibold tracking-[-0.02em]">
              Order a Physical Sample Pack
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sample pack modal"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#E5E5E5] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                    Sample Pack Request Received
                  </h3>
                  <p className="mt-1.5 text-sm text-[#737373] leading-relaxed">
                    Thank you, <span className="font-medium text-[#0A0A0A]">{name}</span>. We have logged your sample pack request for{' '}
                    <span className="font-medium text-[#0A0A0A]">{destinationSummary}</span> and will email dispatch and tracking details to{' '}
                    <span className="font-medium text-[#0A0A0A] break-all">{email}</span>.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-sm text-[#737373] leading-relaxed">
                Includes paper weight swatches, matte, gloss, and soft-touch cover finishes, plus finished paperback, hardcover, and Wire-O notebook examples shipped worldwide.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sample-name" className="block text-sm font-medium text-[#0A0A0A] mb-1">
                    Your Name
                  </label>
                  <input
                    id="sample-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name or imprint"
                    className="w-full h-11 px-3.5 border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                  />
                </div>

                <div>
                  <label htmlFor="sample-email" className="block text-sm font-medium text-[#0A0A0A] mb-1">
                    Email Address
                  </label>
                  <input
                    id="sample-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sample-focus" className="block text-sm font-medium text-[#0A0A0A] mb-1">
                    Primary Sample Focus
                  </label>
                  <select
                    id="sample-focus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="w-full h-11 px-3.5 border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                  >
                    <option value="Paperbacks & Hardcovers">Paperbacks &amp; Hardcovers</option>
                    <option value="Spiral / Wire-O & Custom Journals">Spiral / Wire-O &amp; Custom Journals</option>
                    <option value="Complete Print & Swatch Kit">Complete Print &amp; Swatch Kit</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="sample-country" className="block text-sm font-medium text-[#0A0A0A] mb-1">
                    Country
                  </label>
                  <select
                    id="sample-country"
                    required
                    value={shippingCountry}
                    onChange={(e) => setShippingCountry(e.target.value)}
                    className="w-full h-11 px-3.5 border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                  >
                    <option value="">Select destination country</option>
                    {COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="sample-address" className="block text-sm font-medium text-[#0A0A0A] mb-1">
                  Address Line
                </label>
                <input
                  id="sample-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street address, building, apartment or suite"
                  className="w-full h-11 px-3.5 border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="sample-city" className="block text-sm font-medium text-[#0A0A0A] mb-1">
                    City
                  </label>
                  <input
                    id="sample-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full h-11 px-3.5 border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                  />
                </div>

                <div>
                  <label htmlFor="sample-region" className="block text-sm font-medium text-[#0A0A0A] mb-1">
                    State / Region <span className="text-[#737373] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="sample-region"
                    type="text"
                    value={stateRegion}
                    onChange={(e) => setStateRegion(e.target.value)}
                    placeholder="State or province"
                    className="w-full h-11 px-3.5 border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                  />
                </div>

                <div>
                  <label htmlFor="sample-postal" className="block text-sm font-medium text-[#0A0A0A] mb-1">
                    Postal Code <span className="text-[#737373] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="sample-postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Postal / postcode"
                    className="w-full h-11 px-3.5 border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                  />
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 text-xs font-medium text-[#0A0A0A] bg-[#F5F5F5] border border-[#0A0A0A] rounded-[12px] px-3 py-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-11 px-5 text-sm font-medium text-[#0A0A0A] bg-white border border-[#0A0A0A] hover:bg-[#F5F5F5] rounded-full transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors cursor-pointer"
                >
                  Request Sample Pack
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
