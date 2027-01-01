import {
  ExternalLink,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BUSINESS, IMAGES, ReviewItem } from '../data/siteData';
import { RatingStars } from '../components/RatingStars';
import { ReviewComposer } from '../components/ReviewComposer';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  reviews: ReviewItem[];
  onAddReview: (review: ReviewItem) => void;
}

export function AboutPage({ reviews, onAddReview }: AboutPageProps) {
  const values = [
    {
      icon: Leaf,
      title: '01. Fresh Local Ingredients',
      description:
        'We source seasonal vegetables, dairy, and whole spices every morning so every gravy and tandoor dish tastes honest and aromatic.',
    },
    {
      icon: ShieldCheck,
      title: '02. Clean & Hygienic Kitchen',
      description:
        'Strict daily kitchen sanitation, filtered drinking water, and spotless dining tables give parents and elders complete peace of mind.',
    },
    {
      icon: HeartHandshake,
      title: '03. Warm Jharkhandi Hospitality',
      description:
        'Every table is welcomed with patience and respect — whether you are ordering a quick cup of masala chai or a full family feast.',
    },
    {
      icon: Users,
      title: '04. Built for Families & Groups',
      description:
        'Spacious AC booth seating, calm lighting, easy courtyard parking, and mild-to-spicy options make dining effortless for all ages.',
    },
  ];

  return (
    <div className="page-enter">
      {/* Header Banner */}
      <section className="border-b border-cream-200 dark:border-[#273A30] bg-cream-100/70 dark:bg-forest-900/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
          <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
            Reviews & About
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
            Our Story in Chamarkho, Jarbad
          </h1>
          <p className="mt-3 text-base text-[#4F5D55] dark:text-[#A5B4AC] max-w-2xl leading-relaxed">
            A calm, family-first destination where authentic North Indian
            flavours meet green valley surroundings and sincere service.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Swad Aur Sukoon — Taste & Peace Together
            </h2>
            <p className="text-base leading-relaxed text-[#3E4C44] dark:text-[#C5D1CA]">
              Hotel Green Valley was founded with a simple conviction: good
              highway and hometown hospitality should never force families to
              choose between cleanliness, generous portions, and fair pricing.
            </p>
            <p className="text-base leading-relaxed text-[#3E4C44] dark:text-[#C5D1CA]">
              Nestled amidst greenery at Chamarkho, Jarbad, our air-conditioned
              dining hall and outdoor courtyard welcome locals celebrating
              milestones, weekend family outings, and travellers passing through
              Jharkhand looking for a dependable meal and safe parking.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[4/3] bg-cream-100 dark:bg-forest-900">
              <SafeImage
                src={IMAGES.realInterior}
                alt="Air-conditioned family dining hall inside Hotel Green Valley"
                className="w-full h-full object-cover scale-[1.06] origin-bottom-right"
                fallbackTitle="AC Family Dining Hall"
              />
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mt-20 pt-14 border-t border-cream-200 dark:border-[#273A30]">
          <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
            What Guides Us
          </p>
          <h2 className="font-display text-3xl font-semibold text-[#18241E] dark:text-[#F2F0EA] mb-10">
            Four Promises to Every Guest
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="flex items-start gap-4 pb-8 border-b border-cream-200 dark:border-[#273A30]"
                >
                  <div className="p-2.5 rounded-lg bg-forest-100 dark:bg-forest-900 text-forest-700 dark:text-gold-400 shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4F5D55] dark:text-[#A5B4AC]">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Customer Reviews Showcase + Submit Review */}
      <section className="border-t border-cream-200 dark:border-[#273A30] bg-cream-100/60 dark:bg-forest-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Rating Summary Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-7 rounded-xl bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30]">
                <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide">
                  Google Rating
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold text-[#18241E] dark:text-[#F2F0EA] tabular-nums">
                    {BUSINESS.rating}
                  </span>
                  <span className="text-lg text-[#54625A] dark:text-[#A5B4AC]">
                    / 5.0
                  </span>
                </div>
                <div className="mt-2">
                  <RatingStars rating={BUSINESS.rating} size="lg" />
                </div>
                <p className="mt-2 text-sm text-[#54625A] dark:text-[#A5B4AC]">
                  Based on {BUSINESS.reviewCount} verified Google reviews
                </p>

                <div className="mt-6 space-y-2.5 text-xs text-[#4F5D55] dark:text-[#A5B4AC] tabular-nums">
                  {[
                    { stars: 5, pct: 80, count: 4 },
                    { stars: 4, pct: 20, count: 1 },
                    { stars: 3, pct: 0, count: 0 },
                    { stars: 2, pct: 0, count: 0 },
                    { stars: 1, pct: 0, count: 0 },
                  ].map((row) => (
                    <div key={row.stars} className="flex items-center gap-3">
                      <span className="w-12 shrink-0">{row.stars} stars</span>
                      <div className="flex-1 h-2 rounded-full bg-cream-200 dark:bg-forest-850 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gold-500 dark:bg-gold-400"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-5 text-right">{row.count}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={BUSINESS.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors"
                >
                  <span>Write a Review on Google Maps</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={2} />
                </a>
              </div>
            </div>

            {/* Review Cards + Live Submission Form */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                  Guest Experiences ({reviews.length})
                </h2>
                <p className="mt-1 text-sm text-[#54625A] dark:text-[#A5B4AC]">
                  Read what families say about dining with us — or share your
                  own experience below.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="p-6 rounded-xl bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <RatingStars rating={review.rating} size="sm" />
                        <span className="text-xs text-[#54625A] dark:text-[#A5B4AC]">
                          {review.visitType}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#2D3B33] dark:text-[#D5DFD9]">
                        “{review.text}”
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-cream-200 dark:border-[#273A30]">
                      <p className="text-sm font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#54625A] dark:text-[#A5B4AC] mt-0.5">
                        {review.location} · {review.date}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <ReviewComposer onAddReview={onAddReview} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
