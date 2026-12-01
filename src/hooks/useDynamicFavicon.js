import { useState, useEffect } from 'react';
import { setSectionFavicon, SECTION_METADATA } from '../utils/favicons';
import { getActiveSectionId } from '../utils/scrollSpy';

export function useDynamicFavicon() {
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window !== 'undefined') {
      const initialHash = window.location.hash.replace('#', '');
      if (initialHash && SECTION_METADATA[initialHash]) {
        return initialHash;
      }
    }
    return 'hero';
  });

  useEffect(() => {
    setSectionFavicon(activeSection);
  }, [activeSection]);

  useEffect(() => {
    let currentActive = 'hero';

    const updateActiveSection = (sectionId) => {
      if (currentActive !== sectionId && SECTION_METADATA[sectionId]) {
        currentActive = sectionId;
        setActiveSection(sectionId);
        setSectionFavicon(sectionId);
      }
    };

    const syncFromScroll = () => {
      updateActiveSection(getActiveSectionId(64));
    };

    syncFromScroll();
    window.addEventListener('scroll', syncFromScroll, { passive: true });
    window.addEventListener('resize', syncFromScroll, { passive: true });

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        updateActiveSection(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', syncFromScroll);
      window.removeEventListener('resize', syncFromScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return { activeSection };
}
