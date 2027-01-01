import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS,
  BookingDetails,
  buildBookingWhatsAppMessage,
  buildWhatsAppUrl,
} from '../data/siteData';
import { MapEmbed } from '../components/MapEmbed';

interface ContactPageProps {
  initialOccasion?: string;
}

const TIME_SLOTS = [
  'Morning / Breakfast (8 AM – 11:30 AM)',
  'Lunch (12 PM – 3:30 PM)',
  'Evening Snacks (4 PM – 6:30 PM)',
  'Dinner (7 PM – 10:30 PM)',
];

const OCCASIONS = [
  'Family Dining',
  'Birthday / Anniversary',
  'Group Gathering',
  'Quick Highway Stop',
  'Room / Stay Inquiry',
];

export function ContactPage({ initialOccasion }: ContactPageProps) {
  const [form, setForm] = useState<BookingDetails>({
    name: '',
    phone: '',
    guests: '4',
    date: '',
    timeSlot: TIME_SLOTS[3],
    occasion:
      initialOccasion && OCCASIONS.includes(initialOccasion)
        ? initialOccasion
        : OCCASIONS[0],
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<BookingDetails | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (initialOccasion && OCCASIONS.includes(initialOccasion)) {
      setForm((prev) => ({ ...prev, occasion: initialOccasion }));
    }
  }, [initialOccasion]);

  useEffect(() => {
    if (window.location.hash === '#booking') {
      const target = document.getElementById('booking');
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, []);

  const copyText = (text: string, key: string) => {
    try {
      navigator.clipboard?.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!form.date) {
      setError('Please select a preferred date.');
      return;
    }
    setError('');
    const data = { ...form };
    setSubmitted(data);

    // Prepare beautifully formatted WhatsApp message and open directly to +91 92880 20021
    const waUrl = buildWhatsAppUrl(buildBookingWhatsAppMessage(data));
    try {
      const anchor = document.createElement('a');
      anchor.href = waUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } catch {
      // Fallback remains visible in the confirmation card below
    }
  };

  const submittedMessage = submitted
    ? buildBookingWhatsAppMessage(submitted)
    : '';
  const submittedUrl = submitted ? buildWhatsAppUrl(submittedMessage) : '';

  const livePreviewMessage = buildBookingWhatsAppMessage({
    name: form.name || 'Your Name',
    phone: form.phone || '+91 9XXXX XXXXX',
    guests: form.guests,
    date: form.date || 'Select Date',
    timeSlot: form.timeSlot,
    occasion: form.occasion,
    message: form.message,
  });

  return (
    <div className="page-enter">
      {/* Header Banner */}
      <section className="border-b border-cream-200 dark:border-[#273A30] bg-cream-100/70 dark:bg-forest-900/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
          <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
            Contact & Location
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
            Visit or Reserve a Table
          </h1>
          <p className="mt-3 text-base text-[#4F5D55] dark:text-[#A5B4AC] max-w-2xl leading-relaxed">
            Reach Hotel Green Valley directly by phone or WhatsApp, submit your
            table booking inquiry to send a formatted WhatsApp message straight
            to <span className="tabular-nums font-medium">{BUSINESS.phoneDisplay}</span>, or navigate using the zoomed-in satellite map.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-xl bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30] space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                  {BUSINESS.name}
                </h2>
                <p className="text-sm text-gold-600 dark:text-gold-400 font-medium mt-1">
                  {BUSINESS.category}
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#3E4C44] dark:text-[#C5D1CA]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 mt-0.5 text-forest-700 dark:text-forest-500 shrink-0"
                      strokeWidth={1.75}
                    />
                    <div>
                      <p className="font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                        Address
                      </p>
                      <p className="mt-0.5 leading-relaxed">{BUSINESS.address}</p>
                      <p className="text-xs text-[#54625A] dark:text-[#A5B4AC] tabular-nums mt-1">
                        Coordinates: {BUSINESS.coordinates.display}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(BUSINESS.address, 'address')}
                    aria-label="Copy address"
                    title="Copy address"
                    className="p-2 rounded-lg border border-cream-200 dark:border-[#273A30] hover:bg-cream-100 dark:hover:bg-forest-850 text-[#54625A] dark:text-[#A5B4AC] shrink-0 cursor-pointer"
                  >
                    {copiedKey === 'address' ? (
                      <Check className="w-4 h-4 text-forest-700 dark:text-forest-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-5 h-5 mt-0.5 text-forest-700 dark:text-forest-500 shrink-0"
                      strokeWidth={1.75}
                    />
                    <div>
                      <p className="font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                        Phone & WhatsApp
                      </p>
                      <a
                        href={BUSINESS.phoneHref}
                        className="mt-0.5 inline-block text-base font-semibold text-forest-700 dark:text-gold-400 hover:underline tabular-nums"
                      >
                        {BUSINESS.phoneLocal} ({BUSINESS.phoneDisplay})
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(BUSINESS.phoneDisplay, 'phone')}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                    className="p-2 rounded-lg border border-cream-200 dark:border-[#273A30] hover:bg-cream-100 dark:hover:bg-forest-850 text-[#54625A] dark:text-[#A5B4AC] shrink-0 cursor-pointer"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="w-4 h-4 text-forest-700 dark:text-forest-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 mt-0.5 text-forest-700 dark:text-forest-500 shrink-0"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                      Hours
                    </p>
                    <p className="mt-0.5">{BUSINESS.hours}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-cream-200 dark:border-[#273A30] flex flex-col gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" strokeWidth={2} />
                  <span>Call Now · {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-forest-700/30 dark:border-forest-500/40 bg-forest-100/70 dark:bg-forest-850 hover:bg-forest-100 dark:hover:bg-forest-800 text-forest-800 dark:text-forest-200 text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2} />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900 hover:bg-cream-100 dark:hover:bg-forest-850 text-[#18241E] dark:text-[#F2F0EA] text-sm font-semibold transition-colors"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>

          {/* Table Booking / Inquiry Form with Direct WhatsApp Dispatch */}
          <div id="booking" className="lg:col-span-7 scroll-mt-24">
            <div className="p-7 sm:p-8 rounded-xl bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30]">
              <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-1.5">
                Instant WhatsApp Inquiry
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                Table Booking & Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-[#54625A] dark:text-[#A5B4AC]">
                Fill in your details below. Clicking <strong>Submit Table Inquiry</strong> opens WhatsApp with a neatly pre-filled message ready to send to{' '}
                <span className="tabular-nums font-medium">{BUSINESS.phoneDisplay}</span>.
              </p>

              {submitted ? (
                <div className="mt-6 p-6 rounded-xl bg-forest-100/80 dark:bg-forest-850 border border-forest-200 dark:border-[#2E483A] space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-forest-700 dark:text-forest-500 shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                        WhatsApp Message Ready for {submitted.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#3E4C44] dark:text-[#C5D1CA]">
                        If WhatsApp did not open automatically, click the green button below to send your pre-filled inquiry right now.
                      </p>
                    </div>
                  </div>

                  {/* Formatted Message Preview */}
                  <pre className="p-4 rounded-lg bg-white dark:bg-forest-950 border border-cream-200 dark:border-[#273A30] text-xs sm:text-sm font-sans whitespace-pre-wrap leading-relaxed text-[#2D3B33] dark:text-[#DCE5E0]">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E7E4E] hover:bg-[#17663F] text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={2} />
                      <span>Send on WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(submittedMessage, 'wa-msg')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900 text-[#18241E] dark:text-[#F2F0EA] text-sm font-semibold hover:bg-cream-100 dark:hover:bg-forest-850 transition-colors cursor-pointer"
                    >
                      {copiedKey === 'wa-msg' ? (
                        <>
                          <Check className="w-4 h-4 text-forest-700 dark:text-forest-500" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="px-4 py-2.5 text-sm font-medium text-[#54625A] dark:text-[#A5B4AC] hover:text-[#18241E] dark:hover:text-[#F2F0EA] cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-sm text-rose-800 dark:text-rose-200"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="e.g. Suresh Verma"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm placeholder:text-[#7A8780] dark:placeholder:text-[#6E8077] focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
                      >
                        Contact Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm tabular-nums placeholder:text-[#7A8780] dark:placeholder:text-[#6E8077] focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
                      >
                        Number of Guests
                      </label>
                      <select
                        id="booking-guests"
                        value={form.guests}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, guests: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
                      >
                        {['1', '2', '3', '4', '5', '6', '8', '10+', '20+ Group'].map((n) => (
                          <option key={n} value={n}>
                            {n.includes('Group') ? n : `${n} ${n === '1' ? 'Guest' : 'Guests'}`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, date: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-slot"
                        className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
                      >
                        Preferred Time Slot
                      </label>
                      <select
                        id="booking-slot"
                        value={form.timeSlot}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, timeSlot: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-occasion"
                        className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
                      >
                        Inquiry Type / Occasion
                      </label>
                      <select
                        id="booking-occasion"
                        value={form.occasion}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, occasion: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
                      >
                        {OCCASIONS.map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
                    >
                      Special Request or Message
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="AC booth seating, birthday cake space, vegetarian food note, room inquiry, etc."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm placeholder:text-[#7A8780] dark:placeholder:text-[#6E8077] focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40 resize-y"
                    />
                  </div>

                  {/* Subtle Live Message Preview */}
                  <div className="p-4 rounded-lg bg-cream-50 dark:bg-forest-950 border border-cream-200 dark:border-[#273A30]">
                    <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 mb-2">
                      Live WhatsApp Message Preview
                    </p>
                    <pre className="text-xs font-sans whitespace-pre-wrap leading-relaxed text-[#4F5D55] dark:text-[#A5B4AC]">
                      {livePreviewMessage}
                    </pre>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#1E7E4E] hover:bg-[#17663F] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={2} />
                    <span>Submit Table Inquiry & Open WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Large Zoomed-in Satellite Map */}
        <div className="mt-14">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-1.5">
                Satellite Location Map
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                Exact Location — Chamarkho, Jarbad
              </h2>
            </div>
            <p className="text-xs text-[#54625A] dark:text-[#A5B4AC] tabular-nums">
              Lat {BUSINESS.coordinates.lat}, Lng {BUSINESS.coordinates.lng}
            </p>
          </div>
          <MapEmbed heightClass="h-[440px] md:h-[540px]" />
        </div>
      </section>
    </div>
  );
}
