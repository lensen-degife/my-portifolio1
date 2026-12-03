import { memo, useEffect, useRef, useState } from 'react';
import { ExternalLink, Lock, MousePointerClick } from 'lucide-react';
import ProjectPreviewCarousel from './ProjectPreviewCarousel';

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

/**
 * Editorial color palettes sourced from afterquery.com/research
 * (--color-mark-blue, --color-accent-green, --color-accent-gold, --color-mark-brown, --color-mark-ink)
 */
const AFTERQUERY_FALLBACK_PALETTES = [
  {
    // Cobalt / Academic Blue
    background:
      'radial-gradient(120% 90% at 15% 15%, rgba(79, 121, 176, 0.72) 0%, transparent 60%), linear-gradient(135deg, #2d4995 0%, #2f5bb8 55%, #1e3570 100%)',
    labelColor: '#f8f8f3',
    subColor: 'rgba(248, 248, 243, 0.78)',
    gridColor: 'rgba(248, 248, 243, 0.14)',
    accentPillBg: 'rgba(248, 248, 243, 0.14)',
  },
  {
    // Botanical / Deep Green
    background:
      'radial-gradient(120% 90% at 85% 20%, rgba(29, 155, 84, 0.55) 0%, transparent 60%), linear-gradient(135deg, #026340 0%, #117143 55%, #01442c 100%)',
    labelColor: '#f8f8f3',
    subColor: 'rgba(248, 248, 243, 0.78)',
    gridColor: 'rgba(248, 248, 243, 0.14)',
    accentPillBg: 'rgba(248, 248, 243, 0.14)',
  },
  {
    // Warm Gold / Apricot
    background:
      'radial-gradient(120% 90% at 20% 80%, rgba(232, 168, 95, 0.75) 0%, transparent 60%), linear-gradient(135deg, #d1b56a 0%, #e8a85f 55%, #cdaf5d 100%)',
    labelColor: '#1c1c1a',
    subColor: 'rgba(28, 28, 26, 0.75)',
    gridColor: 'rgba(28, 28, 26, 0.12)',
    accentPillBg: 'rgba(28, 28, 26, 0.08)',
  },
  {
    // Sienna / Terracotta Brown
    background:
      'radial-gradient(120% 90% at 80% 80%, rgba(175, 152, 136, 0.5) 0%, transparent 60%), linear-gradient(135deg, #9c4630 0%, #9b5b23 60%, #6e3b16 100%)',
    labelColor: '#f8f8f3',
    subColor: 'rgba(248, 248, 243, 0.78)',
    gridColor: 'rgba(248, 248, 243, 0.14)',
    accentPillBg: 'rgba(248, 248, 243, 0.14)',
  },
  {
    // Archival Charcoal Ink / Stone
    background:
      'radial-gradient(120% 90% at 25% 20%, rgba(175, 152, 136, 0.28) 0%, transparent 60%), linear-gradient(135deg, #1c1c1a 0%, #242521 50%, #393939 100%)',
    labelColor: '#f8f8f3',
    subColor: 'rgba(248, 248, 243, 0.74)',
    gridColor: 'rgba(248, 248, 243, 0.12)',
    accentPillBg: 'rgba(248, 248, 243, 0.12)',
  },
];

function getFallbackPalette(label, title) {
  const numeric = Number.parseInt(label, 10);
  if (Number.isFinite(numeric)) {
    const idx = ((numeric % AFTERQUERY_FALLBACK_PALETTES.length) + AFTERQUERY_FALLBACK_PALETTES.length) % AFTERQUERY_FALLBACK_PALETTES.length;
    return AFTERQUERY_FALLBACK_PALETTES[idx];
  }
  const seed = `${label || ''}${title || ''}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash + seed.charCodeAt(i)) % AFTERQUERY_FALLBACK_PALETTES.length;
  }
  return AFTERQUERY_FALLBACK_PALETTES[hash];
}

/**
 * Renders a live, desktop-scaled (1280x800) iframe preview for deployed projects,
 * with lazy IntersectionObserver mounting, scroll-safe pointer lock, and graceful static fallbacks.
 */
function LiveProjectPreview({
  liveUrl,
  fallbackImage,
  fallbackImages,
  title,
  embeddable = true,
  fallbackLabel,
  aspectClass = 'aspect-[16/10]',
  autoPlayDelay = 0,
  className = '',
}) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0);
  const [shouldMount, setShouldMount] = useState(false);
  const [loadedUrl, setLoadedUrl] = useState(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const canEmbed = Boolean(liveUrl) && embeddable;
  const isLoaded = canEmbed && loadedUrl === liveUrl;

  useEffect(() => {
    if (!canEmbed) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect?.width ?? el.getBoundingClientRect().width;
        if (width > 0) {
          setScale(width / DESKTOP_WIDTH);
        }
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [canEmbed]);

  useEffect(() => {
    if (!canEmbed || shouldMount) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [canEmbed, shouldMount]);

  const previewImages = fallbackImages?.length
    ? fallbackImages
    : fallbackImage
      ? [{ src: fallbackImage, alt: title }]
      : [];

  if (!canEmbed) {
    const palette = getFallbackPalette(fallbackLabel, title);

    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-[4px] bg-[#f6f5ee] ring-1 ring-inset ring-black/15 ${className}`}
      >
        {previewImages.length > 0 ? (
          <ProjectPreviewCarousel
            images={previewImages}
            title={title}
            aspectClass={aspectClass}
            initialDelay={autoPlayDelay}
            compact
          />
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-center gap-2 px-3 text-center overflow-hidden">
            <div
              aria-hidden="true"
              style={{ background: palette.background }}
              className="absolute inset-0 transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              style={{
                backgroundImage: `radial-gradient(${palette.gridColor} 1px, transparent 1px)`,
                backgroundSize: '14px 14px',
              }}
              className="absolute inset-0 pointer-events-none"
            />
            <span
              style={{ color: palette.labelColor, backgroundColor: palette.accentPillBg }}
              className="relative z-10 px-2 py-0.5 rounded-[2px] font-mono text-xs font-bold tracking-wider"
            >
              {fallbackLabel || '—'}
            </span>
            <span
              style={{ color: palette.subColor }}
              className="relative z-10 font-mono text-[10px] uppercase tracking-widest"
            >
              Preview Unavailable
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={isInteractive ? (e) => e.stopPropagation() : undefined}
      className={`overflow-hidden rounded-[4px] bg-[#f6f5ee] ring-1 ring-inset ring-black/15 ${className}`}
    >
      {/* Minimal editorial control bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between gap-2 px-2 py-1.5 bg-[#f6f5ee] border-b border-black/15 font-mono text-[10px] leading-none"
      >
        <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-black/75">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1d9b54] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1d9b54]" />
          </span>
          <span>Live</span>
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsInteractive((prev) => !prev)}
            aria-pressed={isInteractive}
            title={isInteractive ? 'Lock preview for page scrolling' : 'Interact with live preview'}
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] border transition-colors cursor-pointer uppercase tracking-wider ${
              isInteractive
                ? 'bg-[#2f5bb8] text-white border-[#2f5bb8]'
                : 'bg-[#f8f8f3] text-black/70 border-black/15 hover:text-black hover:border-black/30'
            }`}
          >
            {isInteractive ? <Lock size={10} /> : <MousePointerClick size={10} />}
            <span>{isInteractive ? 'Lock' : 'Interact'}</span>
          </button>

          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Open ${title} in new tab`}
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] bg-[#f8f8f3] text-black/70 border border-black/15 hover:text-[#2f5bb8] hover:border-[#2f5bb8]/40 transition-colors uppercase tracking-wider"
          >
            <span>Open</span>
            <ExternalLink size={10} />
          </a>
        </div>
      </div>

      {/* Fixed aspect-ratio scaled desktop viewport */}
      <div
        ref={containerRef}
        className={`relative w-full ${aspectClass} overflow-hidden bg-[#f6f5ee]`}
      >
        {/* Static image or skeleton shimmer underneath while iframe loads */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {fallbackImage ? (
            <img
              src={fallbackImage}
              alt=""
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full animate-pulse bg-gradient-to-br from-[#f6f5ee] via-[#eceae0] to-[#f6f5ee]" />
          )}
        </div>

        {shouldMount && (
          <iframe
            key={liveUrl}
            src={liveUrl}
            title={`${title} live preview`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            tabIndex={isInteractive ? 0 : -1}
            onLoad={() => setLoadedUrl(liveUrl)}
            style={{
              width: `${DESKTOP_WIDTH}px`,
              height: `${DESKTOP_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className={`absolute top-0 left-0 border-0 bg-white transition-opacity duration-500 ease-out ${
              isLoaded && scale > 0 ? 'opacity-100' : 'opacity-0'
            } ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'}`}
          />
        )}
      </div>
    </div>
  );
}

export default memo(LiveProjectPreview);
