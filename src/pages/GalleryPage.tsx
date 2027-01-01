import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  GalleryCategory,
  IMAGES,
} from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    GalleryCategory | 'All'
  >('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div className="page-enter">
      {/* Header Banner */}
      <section className="border-b border-cream-200 dark:border-[#273A30] bg-cream-100/70 dark:bg-forest-900/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
          <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
            Gallery & Owner
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
            Inside Hotel Green Valley
          </h1>
          <p className="mt-3 text-base text-[#4F5D55] dark:text-[#A5B4AC] max-w-2xl leading-relaxed">
            Meet the family behind our kitchen and take a look around our dining
            hall, signature dishes, parking courtyard, and evening terrace.
          </p>
        </div>
      </section>

      {/* Dedicated Meet the Owner Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 border-b border-cream-200 dark:border-[#273A30]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] aspect-[3/4] max-w-md mx-auto lg:mx-0 bg-cream-100 dark:bg-forest-900">
              <SafeImage
                src={IMAGES.owner}
                alt="Portrait of Hotel Green Valley owner standing warmly in the garden courtyard"
                className="w-full h-full object-cover object-top"
                fallbackTitle="Owner Portrait Placeholder"
              />
            </div>
          </div>

          <div className="lg:col-span-7 max-w-2xl">
            <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
              Meet the Owner
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Shri Rajesh Kumar & Family
            </h2>
            <p className="mt-1.5 text-sm text-[#54625A] dark:text-[#A5B4AC]">
              Founder & Proprietor · Editable placeholder name and biography
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3E4C44] dark:text-[#C5D1CA]">
              <p>
                Born and raised in Jharkhand, our family built Hotel Green
                Valley in Chamarkho, Jarbad with a heartfelt vision: to create a
                clean, welcoming place where local families and long-distance
                travellers can pause, relax, and enjoy honest freshly cooked
                food.
              </p>
              <p>
                Every morning begins with hand-picked vegetables, fresh dairy,
                and freshly ground spices. From slow-simmered dals to hot
                tandoori breads, nothing leaves the kitchen unless it meets the
                same standard we expect for our own children and elders.
              </p>
              <p>
                We are grateful to every guest whose kindness and 4.8-star
                feedback have helped Hotel Green Valley become a trusted family
                destination in the Jarbad community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery with Lightbox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
              Photo Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              Spaces, Dishes & Moments
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Gallery Categories"
            className="flex flex-wrap gap-2"
          >
            {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-forest-700 dark:bg-forest-500 text-white'
                      : 'bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30] text-[#3E4C44] dark:text-[#C5D1CA] hover:bg-cream-100 dark:hover:bg-forest-850'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group text-left rounded-xl overflow-hidden border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-cream-100 dark:bg-forest-850">
                <SafeImage
                  src={photo.src}
                  alt={photo.title}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    photo.cropCorner
                      ? 'scale-[1.07] origin-bottom-right group-hover:scale-[1.12]'
                      : 'group-hover:scale-105'
                  } ${
                    photo.aspect === 'portrait' ? 'object-top' : 'object-center'
                  }`}
                  fallbackTitle={photo.title}
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-gold-600 dark:text-gold-400 font-medium">
                  {photo.category}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                  {photo.title}
                </h3>
                <p className="mt-1 text-xs text-[#54625A] dark:text-[#A5B4AC] line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-forest-950 rounded-xl overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[72vh] overflow-hidden">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.title}
                className={`w-full max-h-[72vh] ${
                  activePhoto.cropCorner
                    ? 'object-cover scale-[1.06] origin-bottom-right'
                    : 'object-contain'
                }`}
                fallbackTitle={activePhoto.title}
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) %
                          visiblePhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % visiblePhotos.length
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={2} />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white">
              <div>
                <p className="text-xs text-gold-300 font-medium">
                  {activePhoto.category}
                </p>
                <h3 className="font-display text-xl font-semibold mt-0.5">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-white/75 mt-1">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="text-xs text-white/60 tabular-nums shrink-0">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
