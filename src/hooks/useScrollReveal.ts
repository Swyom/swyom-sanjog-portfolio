import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Reveals every `.reveal` element once as it scrolls into view, using a single observer.
 * Only elements still below the fold get hidden, so nothing on screen flickers and the
 * prerendered page stays fully visible without JavaScript.
 */
export const useScrollReveal = () => {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.classList.remove('is-waiting');
          observer.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    const waiting = [...document.querySelectorAll('.reveal')].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight
    );
    for (const element of waiting) {
      element.classList.add('is-waiting');
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of waiting) element.classList.remove('is-waiting');
    };
  }, []);
};
