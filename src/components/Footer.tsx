import { Instagram, Linkedin, Facebook } from 'lucide-react';
import { BRAND_NAME, CONTACT_EMAIL, type PageId } from '../data/printingData';
import { FadeIn } from './FadeIn';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Services', page: 'services' },
  { label: 'Our Works', page: 'works' },
  { label: 'Pricing', page: 'pricing' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0A0A0A] text-[#E5E5E5] pt-14 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <FadeIn>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="text-lg font-semibold tracking-[-0.03em] text-white cursor-pointer text-left"
              >
                {BRAND_NAME}
              </button>
              <p className="mt-3 text-sm text-[#E5E5E5]/80 leading-relaxed max-w-md">
                Quality-first custom paperback, hardcover, journal, and notebook printing crafted with careful batch inspection and delivered worldwide.
              </p>
            </FadeIn>
          </div>

          <div className="md:col-span-3">
            <FadeIn delay={0.06}>
              <h2 className="text-sm font-semibold text-white mb-4">Quick Links</h2>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.page}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.page)}
                      className="text-[#E5E5E5]/80 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <div className="md:col-span-4">
            <FadeIn delay={0.12}>
              <h2 className="text-sm font-semibold text-white mb-4">Contact</h2>
              <div className="space-y-2.5 text-sm">
                <p>
                  <span className="text-[#737373]">Email: </span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-white hover:underline break-all">
                    {CONTACT_EMAIL}
                  </a>
                </p>
                <p className="text-[#E5E5E5]/80 leading-relaxed">
                  Tracked worldwide delivery via trusted couriers.
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <Facebook className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.14}>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737373]">
            <p>
              &copy; {BRAND_NAME}. All rights reserved.
            </p>
            <p>
              Book &amp; Custom Notebook Printing · Worldwide Delivery
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
