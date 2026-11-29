import { memo, useEffect, useRef, useState } from 'react';
import { ExternalLink, Lock, MousePointerClick } from 'lucide-react';

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

/**
 * Renders a live, desktop-scaled (1280x800) iframe preview for deployed projects,
 * with lazy IntersectionObserver mounting, scroll-safe pointer lock, and graceful static fallbacks.
 */
function LiveProjectPreview({
  liveUrl,
  fallbackImage,
  title,
  embeddable = true,
  fallbackLabel,
  aspectClass = 'aspect-[16/10]',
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

  if (!canEmbed) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-[4px] bg-[#f6f5ee] ring-1 ring-inset ring-black/15 ${className}`}
      >
        {fallbackImage ? (
          <img
            src={fallbackImage}
            alt={title}
            loading="lazy"
            draggable={false}
            className="w-full h-full object-cover select-none transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-[#f6f5ee] px-3 text-center">
            <span className="font-mono text-xs font-bold text-[#2f5bb8]">
              {fallbackLabel || '—'}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-black/40">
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
