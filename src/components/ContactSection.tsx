import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Mail,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { CONTACT_EMAIL } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface ContactSectionProps {
  onQuoteClick: () => void;
}

export function ContactSection({ onQuoteClick }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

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
    if (!message.trim()) {
      setError('Please share a brief note about your book or notebook project.');
      return;
    }

    setSent(true);
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 min-w-0">
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] [text-wrap:balance]">
                Speak Directly with Our Print Team
              </h2>

              <div className="mt-8 space-y-5 border-t border-[#E5E5E5] pt-6">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#737373]">Email</div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-base font-medium text-[#0A0A0A] hover:underline break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onQuoteClick}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[16px] p-5 sm:p-8 min-w-0">
              {sent ? (
                <div className="bg-white border border-[#E5E5E5] rounded-[16px] p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                        Message Sent
                      </h3>
                      <p className="mt-2 text-sm text-[#737373] leading-relaxed">
                        Thank you, <span className="font-medium text-[#0A0A0A]">{name}</span>. Our print team has received your inquiry and will respond to{' '}
                        <span className="font-medium text-[#0A0A0A] break-all">{email}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setName('');
                          setEmail('');
                          setPhone('');
                          setMessage('');
                        }}
                        className="mt-6 inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                    Send a Message
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-11 px-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
                      Project Details or Questions
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell us about your book title, notebook line, estimated quantity, or US delivery ZIP code..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3.5 bg-white border border-[#E5E5E5] rounded-[12px] text-sm text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0A0A0A] bg-[#F5F5F5] border border-[#0A0A0A] rounded-[12px] px-4 py-3"
                    >
                      <AlertCircle className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#0A0A0A]/85 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
