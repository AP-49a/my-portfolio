import { Expand } from 'lucide-react';
import { useMemo, useState } from 'react';
import { designCategories, designWorks } from '../../data/designs';
import type { DesignCategory } from '../../types';
import { cn } from '../../utils/cn';
import { Lightbox } from './Lightbox';

export function DesignGallery() {
  const [selectedCategory, setSelectedCategory] = useState<DesignCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeCategories = useMemo(
    () =>
      designCategories.filter(
        (category) =>
          category === 'All' ||
          designWorks.some((item) => item.category === category)
      ),
    []
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return designWorks;
    return designWorks.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  };

  const handleNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  };

  return (
    <div>
      {/* Category Filter Tabs (scrollable horizontal rail on narrow mobile) */}
      <div
        role="tablist"
        aria-label="Design work categories"
        className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {activeCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={cn(
                'min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors duration-200',
                isActive
                  ? 'border-[#D4FA52] bg-[#D4FA52] text-[#111111] font-semibold'
                  : 'border-[#303030] bg-transparent text-[#A0A0A0] hover:border-[#F5F5F5]/40 hover:text-[#F5F5F5]'
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Masonry Grid */}
      <div
        className={cn(
          'columns-1 gap-5 sm:columns-2',
          filteredItems.length >= 5 && 'lg:columns-3'
        )}
      >
        {filteredItems.map((work, index) => (
          <figure
            key={work.id}
            className="group mb-5 break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="relative block w-full overflow-hidden rounded-2xl border border-[#303030]/80 bg-[#141414] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FA52]"
              aria-label={`Open ${work.title} (${work.category}) in lightbox`}
            >
              <img
                src={work.image}
                alt={work.alt}
                width={work.width}
                height={work.height}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
              />
              {work.gallery && work.gallery.length > 1 && (
                <span className="absolute left-3 top-3 rounded-full border border-[#303030] bg-[#0C0C0C]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#D4FA52]">
                  {work.gallery.length} Works
                </span>
              )}
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#303030] bg-[#0C0C0C]/80 text-[#F5F5F5] opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>

            <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-1">
              <span className="text-sm font-medium text-[#F5F5F5]">
                {work.title}
              </span>
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A0A0A0]">
                {work.category}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
