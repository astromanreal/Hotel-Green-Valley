import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
}

export function RatingStars({ rating, size = 'sm' }: RatingStarsProps) {
  const iconSize =
    size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <span
      className="inline-flex items-center gap-0.5 text-gold-500 dark:text-gold-400"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <Star
            key={star}
            className={`${iconSize} ${filled ? 'fill-current' : 'opacity-30'}`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        );
      })}
    </span>
  );
}
