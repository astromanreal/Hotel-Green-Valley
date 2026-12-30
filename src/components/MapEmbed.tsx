import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/siteData';

interface MapEmbedProps {
  heightClass?: string;
  showHeader?: boolean;
}

export function MapEmbed({
  heightClass = 'h-[380px] md:h-[440px]',
  showHeader = true,
}: MapEmbedProps) {
  return (
    <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900">
      {showHeader && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 border-b border-cream-200 dark:border-[#273A30]">
          <div className="flex items-start gap-2.5">
            <MapPin
              className="w-4 h-4 mt-0.5 text-forest-700 dark:text-forest-500 shrink-0"
              strokeWidth={1.75}
            />
            <div>
              <p className="text-sm font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                {BUSINESS.address}
              </p>
              <p className="text-xs text-[#54625A] dark:text-[#A5B4AC] tabular-nums mt-0.5">
                Satellite View · Coordinates: {BUSINESS.coordinates.display}
              </p>
            </div>
          </div>
          <a
            href={BUSINESS.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} />
          </a>
        </div>
      )}
      <div className={`relative w-full ${heightClass} bg-cream-100 dark:bg-forest-850`}>
        <iframe
          title="Hotel Green Valley Location — Satellite Map"
          src={BUSINESS.mapEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
