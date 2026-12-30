import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS, PageRoute } from '../data/siteData';
import { RatingStars } from './RatingStars';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (route: PageRoute, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-cream-200 dark:border-[#273A30] bg-cream-100/70 dark:bg-forest-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 max-w-md">
            <a
              href="/"
              onClick={(e) => handleNav('/', e)}
              className="font-display text-2xl font-semibold text-forest-700 dark:text-[#F2F0EA]"
            >
              {BUSINESS.name}
            </a>
            <p className="mt-2 text-sm font-medium text-gold-600 dark:text-gold-400">
              {BUSINESS.category}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4F5D55] dark:text-[#A5B4AC]">
              {BUSINESS.tagline}. Serving freshly cooked North Indian curries,
              tandoor favorites, handi biryani, and warm hospitality to families
              and travellers in Chamarkho, Jarbad.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-[#18241E] dark:text-[#F2F0EA]">
              <RatingStars rating={BUSINESS.rating} size="sm" />
              <span className="font-semibold tabular-nums">
                {BUSINESS.rating} / 5
              </span>
              <span className="text-[#54625A] dark:text-[#A5B4AC]">
                · Based on {BUSINESS.reviewCount} Google reviews
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#18241E] dark:text-[#F2F0EA] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleNav(link.route, e)}
                    className="text-[#4F5D55] dark:text-[#A5B4AC] hover:text-forest-700 dark:hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#18241E] dark:text-[#F2F0EA] mb-4">
              Visit or Call Us
            </h3>
            <div className="space-y-3 text-sm text-[#4F5D55] dark:text-[#A5B4AC]">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 mt-0.5 text-forest-700 dark:text-forest-500 shrink-0"
                  strokeWidth={1.75}
                />
                <span>{BUSINESS.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-forest-700 dark:text-forest-500 shrink-0"
                  strokeWidth={1.75}
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-medium text-[#18241E] dark:text-[#F2F0EA] hover:text-forest-700 dark:hover:text-gold-300 tabular-nums transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-forest-700 dark:text-gold-400 hover:underline"
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream-200 dark:border-[#273A30] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#54625A] dark:text-[#A5B4AC]">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}, Jarbad, Jharkhand. All
            rights reserved.
          </p>
          <p className="tabular-nums">
            {BUSINESS.hours} · Coordinates: {BUSINESS.coordinates.display}
          </p>
        </div>
      </div>
    </footer>
  );
}
