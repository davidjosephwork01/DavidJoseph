import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Mail,
  CheckCircle2,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { CONTACT_EMAIL } from '../data/printingData';
import { FadeIn } from './FadeIn';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryState, setDeliveryState] = useState<'idle' | 'sent' | 'mailto_fallback'>('idle');

  const validateFields = (): boolean => {
    setError('');
    if (!name.trim()) {
      setError('Please enter your name.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!message.trim()) {
      setError('Please share a brief note about your print project.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateFields()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data?.ok) {
        setError(data?.error || 'Unable to send your message right now. Please try again.');
        return;
      }

      if (data.delivered) {
        setDeliveryState('sent');
      } else {
        setDeliveryState('mailto_fallback');
      }
    } catch {
      setError('Connection issue while sending your message. Please try again or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Print Inquiry from ${name.trim() || 'Website Visitor'}`
  )}&body=${encodeURIComponent(
    [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n')
  )}`;

  const resetForm = () => {
    setDeliveryState('idle');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setError('');
  };

  return (
    <section id="contact" className="bg-[#FFFDF9] py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
          <div className="md:col-span-5 min-w-0">
            <FadeIn>
              <h1 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#5B4632] [text-wrap:balance]">
                Contact
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#7A634C] leading-relaxed">
                Send your book specifications, quantity, and timeline using the form. Every inquiry goes directly to our print desk inbox.
              </p>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="mt-6 space-y-5 border-t border-[#E8D5B7] pt-5">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#C86B28] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#7A634C]">Direct Email</div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-base font-medium text-[#5B4632] hover:text-[#C86B28] hover:underline break-all transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="md:col-span-7 min-w-0">
            <FadeIn delay={0.1}>
              {deliveryState === 'sent' ? (
                <div className="bg-[#FBF3E4] border border-[#E8D5B7] rounded-[16px] p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#C86B28] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#5B4632]">
                        Message Sent
                      </h2>
                      <p className="mt-2 text-sm text-[#7A634C] leading-relaxed">
                        Thank you, <span className="font-medium text-[#5B4632]">{name}</span>. Your message has been delivered to{' '}
                        <span className="font-medium text-[#5B4632] break-all">{CONTACT_EMAIL}</span>, and our print team will reply to{' '}
                        <span className="font-medium text-[#5B4632] break-all">{email}</span>.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-[6px] transition-colors cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : deliveryState === 'mailto_fallback' ? (
                <div className="bg-[#FBF3E4] border border-[#E8D5B7] rounded-[16px] p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <Mail className="w-6 h-6 text-[#C86B28] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#5B4632]">
                        Send via Your Email App
                      </h2>
                      <p className="mt-2 text-sm text-[#7A634C] leading-relaxed">
                        Your message details are ready. Click below to open your email app addressed to{' '}
                        <span className="font-medium text-[#5B4632] break-all">{CONTACT_EMAIL}</span>:
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] rounded-[6px] transition-colors whitespace-nowrap"
                        >
                          <span>Open in Email App</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-[#5B4632] bg-[#FFFDF9] border border-[#E8D5B7] hover:bg-[#F5D292]/35 rounded-[6px] transition-colors cursor-pointer"
                        >
                          Edit Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#5B4632]">
                    Send a Message
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#5B4632] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-11 px-3.5 bg-[#FFFDF9] border border-[#DEC7A3] rounded-[12px] text-sm text-[#5B4632] placeholder:text-[#7A634C] focus:outline-none focus:ring-2 focus:ring-[#C86B28]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#5B4632] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 px-3.5 bg-[#FFFDF9] border border-[#DEC7A3] rounded-[12px] text-sm text-[#5B4632] placeholder:text-[#7A634C] focus:outline-none focus:ring-2 focus:ring-[#C86B28]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#5B4632] mb-1.5">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+00 000 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-11 px-3.5 bg-[#FFFDF9] border border-[#DEC7A3] rounded-[12px] text-sm text-[#5B4632] placeholder:text-[#7A634C] focus:outline-none focus:ring-2 focus:ring-[#C86B28]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#5B4632] mb-1.5">
                      Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3.5 resize-none bg-[#FFFDF9] border border-[#DEC7A3] rounded-[12px] text-sm text-[#5B4632] placeholder:text-[#7A634C] focus:outline-none focus:ring-2 focus:ring-[#C86B28]"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 text-sm font-medium text-[#5B4632] bg-[#F5D292]/35 border border-[#C86B28] rounded-[12px] px-4 py-3"
                    >
                      <AlertCircle className="w-4 h-4 text-[#C86B28] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-[#C86B28] hover:bg-[#5B4632] disabled:opacity-60 rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86B28]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
