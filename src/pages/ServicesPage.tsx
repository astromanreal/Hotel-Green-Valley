import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Phone } from 'lucide-react';
import {
  BUSINESS,
  FAQ_ITEMS,
  PageRoute,
  SERVICE_OFFERINGS,
} from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, hash?: string, occasion?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="page-enter">
      {/* Header Banner */}
      <section className="border-b border-cream-200 dark:border-[#273A30] bg-cream-100/70 dark:bg-forest-900/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
          <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
            Services & Hospitality
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
            Dining, Events & Traveller Comfort
          </h1>
          <p className="mt-3 text-base text-[#4F5D55] dark:text-[#A5B4AC] max-w-2xl leading-relaxed">
            Whether you are planning a quiet family dinner, a small celebration,
            a highway meal break, or checking room availability, Hotel Green
            Valley is ready to host you.
          </p>
        </div>
      </section>

      {/* Services Alternating Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 space-y-20">
        {SERVICE_OFFERINGS.map((service, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}
              >
                <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[16/10] bg-cream-100 dark:bg-forest-900">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    className={`w-full h-full object-cover ${
                      service.cropCorner
                        ? 'scale-[1.07] origin-bottom-right'
                        : 'object-center'
                    }`}
                    fallbackTitle={service.title}
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 max-w-xl ${
                  reversed ? 'lg:order-1' : ''
                }`}
              >
                <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2 tabular-nums">
                  {service.number}. {service.subtitle}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#3E4C44] dark:text-[#C5D1CA]">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#3E4C44] dark:text-[#C5D1CA]">
                  {service.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 mt-0.5 text-forest-700 dark:text-forest-500 shrink-0"
                        strokeWidth={2.25}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', 'booking', service.occasion)
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-cream-200 dark:border-[#273A30] bg-cream-100/60 dark:bg-forest-900/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
              Good to Know
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-cream-200 dark:divide-[#273A30] border-y border-cream-200 dark:border-[#273A30]">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-forest-700"
                  >
                    <span className="font-display text-lg font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-forest-700 dark:text-gold-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-[#4F5D55] dark:text-[#A5B4AC]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direct CTA */}
          <div className="mt-12 p-7 rounded-xl bg-forest-700 dark:bg-forest-900 border border-forest-800 dark:border-[#273A30] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-display text-2xl font-semibold">
                Ready to Plan Your Visit?
              </h3>
              <p className="mt-1 text-sm text-white/85">
                Send your table or event inquiry directly to WhatsApp or call us
                anytime.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact', 'booking')}
                className="px-5 py-2.5 rounded-lg bg-white text-forest-800 hover:bg-cream-100 text-sm font-semibold transition-colors cursor-pointer"
              >
                Book a Table
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" strokeWidth={2} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
