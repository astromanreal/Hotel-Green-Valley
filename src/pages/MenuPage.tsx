import { useMemo, useState } from 'react';
import { Phone, Search } from 'lucide-react';
import {
  BUSINESS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
} from '../data/siteData';
import { DietaryMark } from '../components/DietaryMark';

type DietaryFilter = 'all' | 'veg' | 'non-veg';

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    MenuCategory | 'All'
  >('All');
  const [dietary, setDietary] = useState<DietaryFilter>('all');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchDiet =
        dietary === 'all' ||
        (dietary === 'veg' ? item.isVeg : !item.isVeg);
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchDiet && matchSearch;
    });
  }, [selectedCategory, dietary, query]);

  const categoriesToRender = useMemo(() => {
    if (selectedCategory !== 'All') {
      return [selectedCategory];
    }
    return MENU_CATEGORIES.filter((cat) =>
      filteredItems.some((item) => item.category === cat)
    );
  }, [selectedCategory, filteredItems]);

  return (
    <div className="page-enter">
      {/* Header Banner */}
      <section className="border-b border-cream-200 dark:border-[#273A30] bg-cream-100/70 dark:bg-forest-900/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
          <p className="text-xs font-semibold text-gold-600 dark:text-gold-400 tracking-wide mb-2">
            Our Dining Menu
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
            Freshly Prepared, Family Priced
          </h1>
          <p className="mt-3 text-base text-[#4F5D55] dark:text-[#A5B4AC] max-w-2xl leading-relaxed">
            Explore our North Indian classics, smoky tandoor starters, handi
            biryani, Chinese favorites, and comforting beverages. All prices in
            ₹ (INR) are editable sample placeholders.
          </p>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-cream-200 dark:border-[#273A30]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex flex-wrap gap-2"
          >
            {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700 ${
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

          {/* Dietary + Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="inline-flex items-center p-1 rounded-lg bg-cream-100 dark:bg-forest-900 border border-cream-200 dark:border-[#273A30]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'veg', label: 'Veg' },
                  { id: 'non-veg', label: 'Non-Veg' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDietary(opt.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    dietary === opt.id
                      ? 'bg-white dark:bg-forest-850 text-[#18241E] dark:text-[#F2F0EA] shadow-sm'
                      : 'text-[#54625A] dark:text-[#A5B4AC] hover:text-[#18241E] dark:hover:text-[#F2F0EA]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#54625A] dark:text-[#A5B4AC]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes..."
                aria-label="Search menu dishes"
                className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm rounded-lg border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900 text-[#18241E] dark:text-[#F2F0EA] placeholder:text-[#7A8780] dark:placeholder:text-[#6E8077] focus:outline-none focus:ring-2 focus:ring-forest-700/30 dark:focus:ring-forest-500/40"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center rounded-xl border border-cream-200 dark:border-[#273A30] bg-white dark:bg-forest-900">
            <p className="font-display text-xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
              No dishes match your filter
            </p>
            <p className="mt-2 text-sm text-[#54625A] dark:text-[#A5B4AC]">
              Try resetting your search or switching dietary preference.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setDietary('all');
                setQuery('');
              }}
              className="mt-5 px-4 py-2 text-sm font-semibold rounded-lg bg-forest-700 dark:bg-forest-500 text-white hover:bg-forest-800 transition-colors cursor-pointer"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {categoriesToRender.map((category) => {
              const items = filteredItems.filter(
                (item) => item.category === category
              );
              return (
                <div key={category}>
                  <div className="flex items-baseline justify-between gap-4 pb-3 mb-6 border-b border-cream-200 dark:border-[#273A30]">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                      {category}
                    </h2>
                    <span className="text-xs font-medium text-[#54625A] dark:text-[#A5B4AC] tabular-nums">
                      {items.length} {items.length === 1 ? 'dish' : 'dishes'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="p-6 rounded-xl bg-white dark:bg-forest-900 border border-cream-200 dark:border-[#273A30] flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <DietaryMark isVeg={item.isVeg} />
                            {item.signature && (
                              <span className="text-xs font-medium text-gold-600 dark:text-gold-400">
                                Chef&apos;s Favorite
                              </span>
                            )}
                          </div>
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="font-display text-lg font-semibold text-[#18241E] dark:text-[#F2F0EA]">
                              {item.name}
                            </h3>
                            <span className="font-sans text-base font-semibold text-forest-700 dark:text-gold-400 tabular-nums shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#54625A] dark:text-[#A5B4AC]">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Order / Table Callout */}
        <div className="mt-16 p-8 rounded-xl bg-forest-700 dark:bg-forest-900 border border-forest-800 dark:border-[#273A30] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-white">
              Planning a Family Meal or Takeaway Order?
            </h2>
            <p className="mt-2 text-sm text-white/85 leading-relaxed">
              Call us ahead and we will prepare your table or fresh parcel so
              your family is served promptly upon arrival.
            </p>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-forest-800 hover:bg-cream-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4" strokeWidth={2} />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
