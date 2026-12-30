import {
  ArrowRight,
  Car,
  Phone,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  MENU_ITEMS,
  PageRoute,
  SAMPLE_REVIEWS,
} from '../data/siteData';
import { DietaryMark } from '../components/DietaryMark';
import { MapEmbed } from '../components/MapEmbed';
import { RatingStars } from '../components/RatingStars';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const signatureDishes = MENU_ITEMS.filter((item) => item.signature).slice(0, 6);

  const highlights = [
    {
      icon: Star,
      title: `${BUSINESS.rating} / 5 Rated`,
      detail: `Based on ${BUSINESS.reviewCount} Google reviews`,
    },
    {
      icon: Users,
      title: 'Family Friendly',
      detail: 'Spacious & peaceful dining hall',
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

      {/* Featured Menu Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
              From Our Kitchen
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Signature Family Favorites
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#54625A] dark:text-[#A5B4AC]">
              Slow-simmered curries, clay-oven tandoor breads, and fragrant
              biryani cooked fresh for lunch and dinner.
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

        {/* Paired Editorial Food Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[16/10] bg-cream-100 dark:bg-forest-900">
            <SafeImage
              src={IMAGES.curryFeast}
              alt="Paneer Butter Masala, Dal Makhani, butter garlic naan, and tandoori tikka spread"
              className="w-full h-full object-cover"
              fallbackTitle="Signature Indian Thali & Curries"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[16/10] bg-cream-100 dark:bg-forest-900">
            <SafeImage
              src={IMAGES.biryani}
              alt="Aromatic Handi Dum Biryani served with cucumber raita"
              className="w-full h-full object-cover"
              fallbackTitle="Handi Dum Biryani"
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

      {/* Customer Reviews Section */}
      <section className="border-y border-cream-200 dark:border-[#273A30] bg-cream-100/60 dark:bg-forest-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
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
                <span>Sample cards below are editable</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 dark:text-gold-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read All Reviews</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAMPLE_REVIEWS.map((review) => (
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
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
                onClick={() => onNavigate('/contact')}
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
