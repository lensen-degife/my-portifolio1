/**
 * Deterministic scroll-spy helper that tracks the active <section id="...">,
 * reliably highlighting the final section (e.g. Contact) near the bottom of the page.
 */
export function getActiveSectionId(navOffset = 64) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return 'hero';
  }

  const sections = Array.from(document.querySelectorAll('section[id]'));
  if (sections.length === 0) return 'hero';

  if (window.scrollY <= 40) {
    return 'hero';
  }

  const docHeight = document.documentElement.scrollHeight;
  if (window.innerHeight + window.scrollY >= docHeight - 60) {
    return sections[sections.length - 1].id;
  }

  const triggerLine = navOffset + window.innerHeight * 0.28;
  let current = sections[0].id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= triggerLine) {
      current = section.id;
    }
  }
  return current;
}
