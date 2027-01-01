import { useEffect, useMemo, useState } from 'react';
import { PageRoute, ReviewItem, SAMPLE_REVIEWS } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/menu',
  '/services',
  '/gallery',
  '/about',
  '/contact',
];

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'Hotel Green Valley – Family Restaurant in Jarbad, Jharkhand',
  '/menu': 'Menu – Hotel Green Valley | Indian, Tandoor & Biryani',
  '/services': 'Services & Rooms – Hotel Green Valley, Jarbad',
  '/gallery': 'Gallery & Owner – Hotel Green Valley, Chamarkho, Jarbad',
  '/about': 'Reviews & About – Hotel Green Valley (4.8/5 Rated)',
  '/contact': 'Contact & Table Booking – Hotel Green Valley, Jharkhand 825108',
};

const REVIEWS_STORAGE_KEY = 'hgv-guest-reviews';

function resolveRoute(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(normalized as PageRoute)
    ? (normalized as PageRoute)
    : '/';
}

function loadSavedReviews(): ReviewItem[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname)
  );
  const [bookingOccasion, setBookingOccasion] = useState<string | undefined>(
    undefined
  );
  const [savedReviews, setSavedReviews] = useState<ReviewItem[]>(() =>
    loadSavedReviews()
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('hgv-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('hgv-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  const allReviews = useMemo(
    () => [...savedReviews, ...SAMPLE_REVIEWS],
    [savedReviews]
  );

  const handleAddReview = (newReview: ReviewItem) => {
    setSavedReviews((prev) => {
      const next = [newReview, ...prev];
      try {
        localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleNavigate = (
    nextRoute: PageRoute,
    hash?: string,
    occasion?: string
  ) => {
    setBookingOccasion(occasion);
    const nextUrl = hash ? `${nextRoute}#${hash}` : nextRoute;

    if (nextRoute === route) {
      window.history.replaceState({}, '', nextUrl);
      if (hash) {
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    window.history.pushState({}, '', nextUrl);
    setRoute(nextRoute);
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (route) {
      case '/menu':
        return <MenuPage />;
      case '/services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case '/gallery':
        return <GalleryPage />;
      case '/about':
        return (
          <AboutPage reviews={allReviews} onAddReview={handleAddReview} />
        );
      case '/contact':
        return <ContactPage initialOccasion={bookingOccasion} />;
      case '/':
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            reviews={allReviews}
            onAddReview={handleAddReview}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-forest-950 text-[#18241E] dark:text-[#F2F0EA] transition-colors">
      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />
      <main key={route} className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
      <FloatingContact />
    </div>
  );
}
