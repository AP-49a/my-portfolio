import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[], enabled: boolean): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    let frame: number | null = null;
    const update = () => {
      frame = null;
      // Track the last section to pass a reading line below the fixed header.
      const readingLine = Math.max(88, Math.min(window.innerHeight * 0.2, 160));
      let nextId: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        nextId = section.id;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && window.scrollY >= maxScroll - 1) {
        nextId = sections[sections.length - 1].id;
      }
      setActiveId(nextId);
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    for (const section of sections) observer.observe(section);
    scheduleUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      observer.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [enabled, sectionIds]);

  return enabled ? activeId : null;
}
