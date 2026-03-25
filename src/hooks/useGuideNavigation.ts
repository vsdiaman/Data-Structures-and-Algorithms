import { useEffect, useState } from 'react';

export function useGuideNavigation() {
  const [progress, setProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('intro');

  useEffect(() => {
    const updateProgress = () => {
      const totalScrollableHeight = document.body.scrollHeight - window.innerHeight;

      if (totalScrollableHeight <= 0) {
        setProgress(0);
        return;
      }

      const scrollPercentage = (window.scrollY / totalScrollableHeight) * 100;
      setProgress(Math.min(100, Math.max(0, scrollPercentage)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.section'));

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (!visibleEntry) {
          return;
        }

        setActiveSectionId(visibleEntry.target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      return;
    }

    const sectionId = window.location.hash.replace('#', '');
    const targetSection = document.getElementById(sectionId);

    if (!targetSection) {
      return;
    }

    requestAnimationFrame(() => {
      targetSection.scrollIntoView({ block: 'start' });
      setActiveSectionId(sectionId);
    });
  }, []);

  return {
    progress,
    activeSectionId,
  };
}
