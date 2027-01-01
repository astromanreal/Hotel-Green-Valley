import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';

export function FloatingContact() {
  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col gap-2.5"
      aria-label="Quick Contact Actions"
    >
      <a
        href={BUSINESS.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1E7E4E] hover:bg-[#17663F] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E7E4E]"
      >
        <MessageCircle className="w-5 h-5" strokeWidth={2} />
      </a>
      <a
        href={BUSINESS.phoneHref}
        aria-label={`Call ${BUSINESS.phoneDisplay}`}
        title={`Call ${BUSINESS.phoneDisplay}`}
        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-forest-700 hover:bg-forest-800 dark:bg-gold-500 dark:hover:bg-gold-600 text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
      >
        <Phone className="w-5 h-5" strokeWidth={2} />
      </a>
    </div>
  );
}
