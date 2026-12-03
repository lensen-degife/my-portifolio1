import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

/**
 * Scrollable, auto-advancing horizontal screenshot carousel for project previews.
 * Supports manual forward/backward buttons, trackpad/touch horizontal scrolling,
 * keyboard arrow navigation, dot indicators, and viewport-aware auto-scroll.
 */
export default function ProjectPreviewCarousel({
  images,
  title,
  aspectClass = 'aspect-[16/10]',
  autoPlayInterval = 3500,
  initialDelay = 0,
  compact = true,
  showCaption = false,
  captionPrefix = 'Preview //',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  const activeIndexRef = useRef(0);

  const slides = useMemo(() => {
    if (!Array.isArray(images)) return [];
    return images
      .filter(Boolean)
      .map((item, idx) =>
        typeof item === 'string'
          ? { src: item, alt: `${title} preview ${idx + 1}`, caption: '' }
          : {
              src: item.src,
              alt: item.alt || `${title} preview ${idx + 1}`,
              caption: item.caption || '',
            }
      )
      .filter((item) => Boolean(item.src));
  }, [images, title]);

  const count = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const clampedIndex = count > 0 ? Math.min(activeIndex, count - 1) : 0;

  const scrollToSlide = useCallback(
    (targetIndex, behaviorOverride) => {
      const el = scrollRef.current;
      if (!el || count <= 1) return;

      const wrappedIndex = ((targetIndex % count) + count) % count;
      activeIndexRef.current = wrappedIndex;
      setActiveIndex(wrappedIndex);

      const width = el.clientWidth;
      if (width > 0) {
        el.scrollTo({
          left: wrappedIndex * width,
          behavior: behaviorOverride ?? (shouldReduceMotion ? 'auto' : 'smooth'),
        });
      }
    },
    [count, shouldReduceMotion]
  );

  const goPrev = useCallback(
    (e) => {
      e?.stopPropagation();
      scrollToSlide(activeIndexRef.current - 1);
    },
    [scrollToSlide]
  );

  const goNext = useCallback(
    (e) => {
      e?.stopPropagation();
      scrollToSlide(activeIndexRef.current + 1);
    },
    [scrollToSlide]
  );

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || el.clientWidth <= 0 || count <= 1) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    const bounded = Math.max(0, Math.min(nextIdx, count - 1));
    if (bounded !== activeIndexRef.current) {
      activeIndexRef.current = bounded;
      setActiveIndex(bounded);
    }
  }, [count]);

  const handleKeyDown = useCallback(
    (e) => {
      if (count <= 1) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        scrollToSlide(activeIndexRef.current - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        scrollToSlide(activeIndexRef.current + 1);
      }
    },
    [count, scrollToSlide]
  );

  // Keep slide alignment snapped cleanly on container resize
  useEffect(() => {
    if (count <= 1) return;
    const el = scrollRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      if (el.clientWidth > 0) {
        el.scrollTo({
          left: activeIndexRef.current * el.clientWidth,
          behavior: 'auto',
        });
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [count]);

  // Only auto-advance while this project preview is visible in the viewport
  useEffect(() => {
    if (count <= 1) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [count]);

  // Auto-scroll forward on an interval (with optional stagger delay per project)
  useEffect(() => {
    if (count <= 1 || !isInView || isPaused || shouldReduceMotion) return;

    let intervalId = null;
    const startTimeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        scrollToSlide(activeIndexRef.current + 1, 'smooth');
      }, autoPlayInterval);
    }, Math.max(0, initialDelay));

    return () => {
      window.clearTimeout(startTimeoutId);
      if (intervalId !== null) {
        window.clearInterval(intervalId);
      }
    };
  }, [count, isInView, isPaused, shouldReduceMotion, autoPlayInterval, initialDelay, scrollToSlide]);

  if (count === 0) return null;

  const activeSlide = slides[clampedIndex] || slides[0];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      tabIndex={count > 1 ? 0 : undefined}
      role="region"
      aria-roledescription={count > 1 ? 'carousel' : undefined}
      aria-label={count > 1 ? `${title} preview gallery` : title}
      className={`group/carousel relative w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5bb8] rounded-[2px] ${className}`}
    >
      <div className={`relative w-full ${aspectClass} overflow-hidden rounded-[2px] bg-[#f6f5ee]`}>
        {/* Horizontal Snap Scroll Track */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, idx) => (
            <div
              key={`${slide.src}-${idx}`}
              className="w-full h-full shrink-0 snap-center snap-always overflow-hidden"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? 'lazy' : 'eager'}
                draggable={false}
                className="w-full h-full object-cover select-none transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        {/* Forward / Backward Controls & Slide Indicators */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous ${title} preview`}
              title="Previous preview"
              className={`absolute top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center bg-[#f8f8f3]/95 backdrop-blur-[2px] border border-black/15 text-black/80 hover:text-[#2f5bb8] hover:border-[#2f5bb8]/60 hover:bg-[#f6f5ee] shadow-[0_2px_8px_rgba(0,0,0,0.06)] active:scale-[0.94] transition-[transform,color,border-color,background-color,opacity] duration-150 ease-out cursor-pointer opacity-90 sm:opacity-75 sm:group-hover/carousel:opacity-100 focus-visible:opacity-100 ${
                compact ? 'left-1.5 w-6 h-6 rounded-[2px]' : 'left-3 w-8 h-8 rounded-[4px]'
              }`}
            >
              <ArrowLeft size={compact ? 12 : 15} />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={`Next ${title} preview`}
              title="Next preview"
              className={`absolute top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center bg-[#f8f8f3]/95 backdrop-blur-[2px] border border-black/15 text-black/80 hover:text-[#2f5bb8] hover:border-[#2f5bb8]/60 hover:bg-[#f6f5ee] shadow-[0_2px_8px_rgba(0,0,0,0.06)] active:scale-[0.94] transition-[transform,color,border-color,background-color,opacity] duration-150 ease-out cursor-pointer opacity-90 sm:opacity-75 sm:group-hover/carousel:opacity-100 focus-visible:opacity-100 ${
                compact ? 'right-1.5 w-6 h-6 rounded-[2px]' : 'right-3 w-8 h-8 rounded-[4px]'
              }`}
            >
              <ArrowRight size={compact ? 12 : 15} />
            </button>

            {/* Bottom Editorial Index Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className={`absolute left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-[#f8f8f3]/95 backdrop-blur-[2px] border border-black/15 shadow-[0_2px_8px_rgba(0,0,0,0.06)] ${
                compact ? 'bottom-1.5 px-2 py-1 rounded-[2px]' : 'bottom-3 px-2.5 py-1.5 rounded-[4px]'
              }`}
            >
              <div className="flex items-center gap-1">
                {slides.map((_, idx) => {
                  const isActive = idx === clampedIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToSlide(idx);
                      }}
                      aria-label={`Go to preview ${idx + 1} of ${count}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`rounded-[1px] transition-all duration-200 cursor-pointer ${
                        isActive
                          ? `${compact ? 'w-3.5 h-1' : 'w-5 h-1.5'} bg-[#2f5bb8]`
                          : `${compact ? 'w-1.5 h-1' : 'w-2 h-1.5'} bg-black/20 hover:bg-black/45`
                      }`}
                    />
                  );
                })}
              </div>
              <span
                className={`font-mono leading-none text-black/65 tabular-nums tracking-wider ${
                  compact ? 'text-[9px]' : 'text-[10px]'
                }`}
              >
                {String(clampedIndex + 1).padStart(2, '0')}/{String(count).padStart(2, '0')}
              </span>
            </div>
          </>
        )}
      </div>

      {showCaption && (
        <figcaption className="mt-2 font-mono text-[11px] text-black/50 px-1 flex items-center justify-between gap-2">
          <span className="truncate">
            {activeSlide?.caption
              ? `${captionPrefix} ${activeSlide.caption}`
              : `${captionPrefix} Screenshot of ${title}.`}
          </span>
          {count > 1 && (
            <span className="shrink-0 tabular-nums">
              {String(clampedIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          )}
        </figcaption>
      )}
    </div>
  );
}
