import { useState, useEffect } from 'react';
import { Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { BUSINESS, NAV_LINKS, PageRoute } from '../data/siteData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({
  currentRoute,
  onNavigate,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (route: PageRoute, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 md:h-[72px] w-full bg-cream-50/95 dark:bg-forest-950/95 backdrop-blur-md border-b border-cream-200 dark:border-[#273A30] transition-colors">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-forest-700 dark:text-[#F2F0EA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700"
        >
          {BUSINESS.name}
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => handleLinkClick(link.route, e)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700 ${
                  active
                    ? 'text-forest-700 dark:text-gold-300'
                    : 'text-[#3E4C44] dark:text-[#C5D1CA] hover:text-forest-700 dark:hover:text-[#F2F0EA]'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-forest-700 dark:bg-gold-400"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900 text-[#18241E] dark:text-[#F2F0EA] hover:bg-cream-100 dark:hover:bg-forest-850 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-gold-400" strokeWidth={1.75} />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-forest-700" strokeWidth={1.75} />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href={BUSINESS.phoneHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
          >
            <Phone className="w-4 h-4" strokeWidth={2} />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900 text-[#18241E] dark:text-[#F2F0EA] hover:bg-cream-100 dark:hover:bg-forest-850 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-b border-cream-200 dark:border-[#273A30] bg-cream-50 dark:bg-forest-950 px-4 py-4 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = currentRoute === link.route;
              return (
                <a
                  key={link.route}
                  href={link.route}
                  onClick={(e) => handleLinkClick(link.route, e)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-forest-100 dark:bg-forest-900 text-forest-700 dark:text-gold-300'
                      : 'text-[#18241E] dark:text-[#E5EBE7] hover:bg-cream-100 dark:hover:bg-forest-900'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-cream-200 dark:border-[#273A30] flex flex-col gap-2">
            <a
              href={BUSINESS.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-forest-700 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-600 text-white text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" strokeWidth={2} />
              <span>Call Now · {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
