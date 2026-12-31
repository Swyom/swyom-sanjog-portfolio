import { useEffect, useState } from 'react';

/** Returns the id of the section currently crossing the upper-middle of the viewport. */
export const useActiveSection = (ids: readonly string[]): string => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (ids.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: '-35% 0px -64% 0px' }
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
};
