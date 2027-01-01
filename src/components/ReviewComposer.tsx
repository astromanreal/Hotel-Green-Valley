import { useState } from 'react';
import { CheckCircle2, ExternalLink, Star } from 'lucide-react';
import { BUSINESS, ReviewItem } from '../data/siteData';

interface ReviewComposerProps {
  onAddReview: (review: ReviewItem) => void;
  compact?: boolean;
}

const VISIT_TYPES = [
  'Family Dinner',
  'Weekend Lunch',
  'Family Celebration',
  'Highway Stopover',
  'Takeaway Order',
];

export function ReviewComposer({
  onAddReview,
  compact = false,
}: ReviewComposerProps) {
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [visitType, setVisitType] = useState(VISIT_TYPES[0]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim()) {
      setError('Please enter your name so we can thank you properly.');
      return;
    }
    if (text.trim().length < 10) {
      setError('Please share a short sentence about your experience.');
      return;
    }
    setError('');
    const newReview: ReviewItem = {
      id: `guest-${Date.now()}`,
      author: author.trim(),
      location: location.trim() || 'Jharkhand',
      rating,
      visitType,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      text: text.trim(),
    };
    onAddReview(newReview);
    setSubmitted(true);
    setAuthor('');
    setLocation('');
    setText('');
    setRating(5);
  };

  if (submitted) {
    return (
      <div className="p-6 sm:p-7 rounded-xl bg-forest-100/80 dark:bg-forest-850 border border-forest-200 dark:border-[#2E483A]">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-forest-700 dark:text-forest-500 shrink-0 mt-0.5"
            strokeWidth={2}
          />
          <div>
            <h3 className="font-display text-xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Thank You for Sharing Your Feedback!
            </h3>
            <p className="mt-1.5 text-sm text-[#3E4C44] dark:text-[#C5D1CA] leading-relaxed">
              Your review is now displayed on this page. Would you also like to
              share your kind words on Google Maps to help other families find
              us?
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BUSINESS.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors"
              >
                <span>Post on Google Maps</span>
                <ExternalLink className="w-4 h-4" strokeWidth={2} />
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900 text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] hover:bg-cream-100 dark:hover:bg-forest-850 transition-colors cursor-pointer"
              >
                Write Another Review
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-xl bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30] ${
        compact ? 'p-6' : 'p-7 sm:p-8'
      }`}
      noValidate
    >
      <div className="mb-5">
        <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-1">
          Guest Feedback
        </p>
        <h3 className="font-display text-2xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
          Share Your Experience
        </h3>
        <p className="mt-1 text-sm text-[#54625A] dark:text-[#A5B4AC]">
          Dined with us recently? Leave a review below to inspire other families
          visiting Jarbad.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-sm text-rose-800 dark:text-rose-200"
        >
          {error}
        </div>
      )}

      {/* Interactive Star Selector */}
      <div className="mb-5">
        <span className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-2">
          Your Rating
        </span>
        <div
          className="inline-flex items-center gap-1.5"
          onMouseLeave={() => setHoveredRating(0)}
          role="radiogroup"
          aria-label="Star rating"
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= (hoveredRating || rating);
            return (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={rating === star}
                aria-label={`${star} star${star > 1 ? 's' : ''}`}
                onMouseEnter={() => setHoveredRating(star)}
                onClick={() => setRating(star)}
                className="p-1 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-forest-700"
              >
                <Star
                  className={`w-6 h-6 transition-colors ${
                    active
                      ? 'text-gold-500 dark:text-gold-400 fill-current'
                      : 'text-cream-200 dark:text-[#334A3E]'
                  }`}
                  strokeWidth={1.75}
                />
              </button>
            );
          })}
          <span className="ml-2 text-sm font-medium text-[#54625A] dark:text-[#A5B4AC] tabular-nums">
            {rating} / 5
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label
            htmlFor="review-author"
            className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="review-author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="e.g. Rajesh Prasad"
            className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm placeholder:text-[#7A8780] dark:placeholder:text-[#6E8077] focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
          />
        </div>
        <div>
          <label
            htmlFor="review-location"
            className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
          >
            City / Village
          </label>
          <input
            id="review-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Giridih, Jharkhand"
            className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm placeholder:text-[#7A8780] dark:placeholder:text-[#6E8077] focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
          />
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="review-visit"
          className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
        >
          Visit Type
        </label>
        <select
          id="review-visit"
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
        >
          {VISIT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-5">
        <label
          htmlFor="review-text"
          className="block text-sm font-medium text-[#18241E] dark:text-[#F2F0EA] mb-1.5"
        >
          Your Review *
        </label>
        <textarea
          id="review-text"
          rows={compact ? 3 : 4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tell us what you enjoyed most — food, hospitality, AC hall, or parking..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] text-sm placeholder:text-[#7A8780] dark:placeholder:text-[#6E8077] focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40 resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="px-6 py-2.5 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Submit Review
        </button>
        <a
          href={BUSINESS.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-700 dark:text-gold-400 hover:underline"
        >
          <span>Or review on Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
        </a>
      </div>
    </form>
  );
}
