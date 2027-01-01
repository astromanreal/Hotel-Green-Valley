import { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Car,
  ChevronDown,
  MessageCircle,
  Phone,
  ShieldCheck,
  Snowflake,
  Star,
  Users,
} from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  MENU_ITEMS,
  PageRoute,
  ReviewItem,
  SERVICE_OFFERINGS,
} from '../data/siteData';
import { DietaryMark } from '../components/DietaryMark';
import { MapEmbed } from '../components/MapEmbed';
import { RatingStars } from '../components/RatingStars';
import { ReviewComposer } from '../components/ReviewComposer';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string, occasion?: string) => void;
  reviews: ReviewItem[];
  onAddReview: (review: ReviewItem) => void;
}

export function HomePage({ onNavigate, reviews, onAddReview }: HomePageProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const signatureDishes = MENU_ITEMS.filter((item) => item.signature).slice(0, 6);
  const previewReviews = reviews.slice(0, 4);

  const highlights = [
    {
      icon: Star,
      title: `${BUSINESS.rating} / 5 Rated`,
      detail: `Based on ${BUSINESS.reviewCount} Google reviews`,
    },
    {
      icon: Snowflake,
      title: 'AC Family Dining',
      detail: 'Cool booth seating & calm lighting',
    },
    {
      icon: ShieldCheck,
      title: 'Hygienic Kitchen',
      detail: 'Freshly cooked to order daily',
    },
    {
      icon: Car,
      title: 'Parking Available',
      detail: 'Wide open courtyard for cars',
    },
  ];

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="relative w-full min-h-[540px] lg:min-h-[620px] flex items-end overflow-hidden bg-forest-950">
        <SafeImage
          src={IMAGES.hero}
          alt="Hotel Green Valley courtyard terrace surrounded by green trees at dusk"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gold-300 tracking-wide mb-3">
              {BUSINESS.category} · {BUSINESS.shortAddress}
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08] font-semibold text-white tracking-tight">
              {BUSINESS.name}
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-white/90 font-normal max-w-xl leading-relaxed">
              {BUSINESS.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/menu')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-forest-600 hover:bg-forest-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4" strokeWidth={2} />
                <span>Call Now · {BUSINESS.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact', 'booking')}
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-gold-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
                <span className="underline underline-offset-4">Book a Table</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section
        aria-label="Restaurant Highlights"
        className="border-b border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-cream-200 dark:divide-[#273A30]">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="py-6 px-4 sm:px-6 flex items-start gap-3.5"
                >
                  <Icon
                    className="w-5 h-5 mt-0.5 text-forest-700 dark:text-gold-400 shrink-0"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#18241E] dark:text-[#F2F0EA] tabular-nums">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#54625A] dark:text-[#A5B4AC] mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Short Table Booking & Inquiry Redirect Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <div className="p-6 sm:p-8 rounded-xl bg-forest-700 dark:bg-forest-900 border border-forest-800 dark:border-[#273A30] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="p-3 rounded-lg bg-white/15 shrink-0 hidden sm:flex">
              <CalendarCheck className="w-6 h-6 text-gold-300" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-xs font-semibold text-gold-300 tracking-wide">
                Quick Reservation
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white">
                Table Booking & Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-white/85 leading-relaxed">
                Reserve a family table, birthday dinner, or takeaway stopover in
                seconds — submit your details on our booking form to send a
                ready-made WhatsApp confirmation straight to our team.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/contact', 'booking')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-forest-800 hover:bg-cream-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            <span>Book Table / Send Inquiry</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </section>

      {/* Featured Menu Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
              From Our Kitchen
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Signature Family Favorites
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#54625A] dark:text-[#A5B4AC]">
              Slow-simmered curries, clay-oven tandoor breads, Chilli Paneer,
              and fragrant biryani cooked fresh for lunch and dinner.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 dark:text-gold-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        {/* Paired Real Food Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[16/10] bg-cream-100 dark:bg-forest-900">
            <SafeImage
              src={IMAGES.realFeast}
              alt="Actual family table spread at Hotel Green Valley featuring Chilli Paneer, crispy starters, curry, paratha, fried rice, and salad"
              className="w-full h-full object-cover scale-[1.06] origin-bottom-right"
              fallbackTitle="Signature Family Table Spread"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[16/10] bg-cream-100 dark:bg-forest-900">
            <SafeImage
              src={IMAGES.realChilliPaneer}
              alt="Fresh Chilli Paneer tossed with green capsicum served at Hotel Green Valley"
              className="w-full h-full object-cover object-center"
              fallbackTitle="Fresh Chilli Paneer"
            />
          </div>
        </div>

        {/* 6 Signature Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {signatureDishes.map((dish) => (
            <article
              key={dish.id}
              className="flex flex-col justify-between p-6 rounded-xl bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <DietaryMark isVeg={dish.isVeg} />
                  <span className="text-xs text-[#54625A] dark:text-[#A5B4AC]">
                    {dish.category}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                    {dish.name}
                  </h3>
                  <span className="font-sans text-base font-semibold text-forest-700 dark:text-gold-400 tabular-nums shrink-0">
                    ₹{dish.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#54625A] dark:text-[#A5B4AC]">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-[#54625A] dark:text-[#A5B4AC]">
          Prices shown in ₹ (INR) are sample placeholder rates and can be updated anytime.
        </p>
      </section>

      {/* Services & Hospitality Overview */}
      <section className="border-y border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
                What We Offer
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                More Than a Family Meal
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 dark:text-gold-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Services & Rooms</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_OFFERINGS.slice(0, 3).map((srv) => (
              <div
                key={srv.id}
                className="flex flex-col justify-between p-6 rounded-xl bg-cream-50 dark:bg-forest-900 border border-cream-200 dark:border-[#273A30]"
              >
                <div>
                  <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tabular-nums">
                    {srv.number}. {srv.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#54625A] dark:text-[#A5B4AC]">
                    {srv.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', 'booking', srv.occasion)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 dark:text-gold-400 hover:underline cursor-pointer self-start"
                >
                  <span>{srv.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inside Our Dining Hall (Real Photos) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
              Inside Our Restaurant
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Air-Conditioned Family Seating
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#54625A] dark:text-[#A5B4AC]">
              Clean booth seating, cool AC comfort, and warm ambient lighting
              designed for relaxed meals with loved ones.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/gallery')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 dark:text-gold-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>See Full Gallery</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[16/10] bg-cream-100 dark:bg-forest-900">
            <SafeImage
              src={IMAGES.realInterior}
              alt="Air-conditioned indoor family booth seating at Hotel Green Valley"
              className="w-full h-full object-cover scale-[1.06] origin-bottom-right"
              fallbackTitle="AC Family Dining Hall"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[16/10] bg-cream-100 dark:bg-forest-900">
            <SafeImage
              src={IMAGES.realCeiling}
              alt="Curved modern ceiling with warm cove lighting inside Hotel Green Valley"
              className="w-full h-full object-cover scale-[1.08] origin-bottom-right"
              fallbackTitle="Ambient Ceiling Lighting"
            />
          </div>
        </div>
      </section>

      {/* Customer Reviews Section + Share Your Experience */}
      <section className="border-y border-cream-200 dark:border-[#273A30] bg-cream-100/60 dark:bg-forest-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
                Guest Voices
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                Rated {BUSINESS.rating} / 5 by Families
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#54625A] dark:text-[#A5B4AC]">
                <RatingStars rating={BUSINESS.rating} size="md" />
                <span className="font-semibold text-[#18241E] dark:text-[#F2F0EA] tabular-nums">
                  {BUSINESS.rating} Stars
                </span>
                <span aria-hidden="true">·</span>
                <span>Based on {BUSINESS.reviewCount} Google reviews</span>
                <span aria-hidden="true">·</span>
                <Users className="w-3.5 h-3.5 inline-block" strokeWidth={1.75} />
                <span className="tabular-nums">{reviews.length} shared here</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{showReviewForm ? 'Hide Review Form' : 'Share Your Review'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    showReviewForm ? 'rotate-180' : ''
                  }`}
                  strokeWidth={2}
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 dark:text-gold-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>All Reviews</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
          </div>

          {showReviewForm && (
            <div className="mb-10 max-w-3xl">
              <ReviewComposer onAddReview={onAddReview} compact />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between p-6 rounded-xl bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30]"
              >
                <div>
                  <RatingStars rating={review.rating} size="sm" />
                  <p className="mt-4 text-sm leading-relaxed text-[#2D3B33] dark:text-[#D5DFD9]">
                    “{review.text}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-cream-200 dark:border-[#273A30]">
                  <p className="text-sm font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#54625A] dark:text-[#A5B4AC] mt-0.5">
                    {review.visitType} · {review.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Owner Welcome */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[4/5] max-w-md mx-auto lg:mx-0 bg-cream-100 dark:bg-forest-900">
              <SafeImage
                src={IMAGES.owner}
                alt="Owner of Hotel Green Valley welcoming guests in the garden courtyard"
                className="w-full h-full object-cover object-top"
                fallbackTitle="Host & Founder Portrait"
              />
            </div>
          </div>
          <div className="lg:col-span-7 max-w-2xl">
            <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
              A Note from Our Family
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Namaste & Welcome to Green Valley
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#3E4C44] dark:text-[#C5D1CA]">
              When we opened Hotel Green Valley here in Chamarkho, Jarbad, our
              promise was simple: serve food with the same care, cleanliness,
              and warmth that we offer our own family at home. Whether you are
              stopping along the road for masala chai or gathering relatives for
              a weekend feast, we want every guest to leave full and peaceful.
            </p>
            <div className="mt-6">
              <p className="font-display text-lg font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                Shri Rajesh Kumar & Family
              </p>
              <p className="text-xs text-[#54625A] dark:text-[#A5B4AC] mt-0.5">
                Founder & Host · Editable placeholder name & photo
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Meet the Owner & Gallery</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact', 'booking')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900 hover:bg-cream-100 dark:hover:bg-forest-850 text-[#18241E] dark:text-[#F2F0EA] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Book a Table</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Satellite Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-8">
          <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
            Find Us Easily
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
            Visit Us in Chamarkho, Jarbad
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#54625A] dark:text-[#A5B4AC]">
            Located with convenient highway access and open courtyard parking
            for families and travellers.
          </p>
        </div>
        <MapEmbed heightClass="h-[360px] md:h-[420px]" />
      </section>
    </div>
  );
}
