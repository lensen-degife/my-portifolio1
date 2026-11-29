/**
 * AfterQuery Signature Motion Tokens & Presets
 * Mirrors AfterQuery's [data-reveal], [data-stagger], and modal-pop curves:
 * - --ease-brand: cubic-bezier(0.23, 0.98, 0.56, 1)
 * - Section reveals: opacity 0 -> 1, translateY(50px) -> 0 over 2s
 * - Staggered items: opacity 0 -> 1, translateY(28px) -> 0 over 0.8s
 * - Replays every time an element re-enters the viewport (once: false)
 */

export const BRAND_EASE = [0.23, 0.98, 0.56, 1];

export const revealBlock = (
  shouldReduceMotion,
  { y = 50, delay = 0, duration = 2, scale = 1 } = {}
) => ({
  initial: shouldReduceMotion
    ? false
    : { opacity: 0, y, ...(scale !== 1 ? { scale } : {}) },
  whileInView: { opacity: 1, y: 0, ...(scale !== 1 ? { scale: 1 } : {}) },
  viewport: { once: false, amount: 'some' },
  transition: {
    duration: shouldReduceMotion ? 0 : duration,
    delay: shouldReduceMotion ? 0 : delay,
    ease: BRAND_EASE,
  },
});

export const staggerItem = (shouldReduceMotion, index = 0, step = 0.14) => ({
  initial: shouldReduceMotion ? false : { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 'some' },
  transition: {
    duration: shouldReduceMotion ? 0 : 0.8,
    delay: shouldReduceMotion ? 0 : Math.min(index, 6) * step,
    ease: BRAND_EASE,
  },
});
