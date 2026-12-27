import { useEffect } from 'react';

/**
 * Observes elements with .reveal / .reveal-left / .reveal-right and
 * adds `.visible` when they intersect the viewport.
 *
 * Also watches for new reveal elements being added to the DOM later (e.g.
 * when a filter changes and new cards mount), so they don't get stuck at
 * opacity:0 because they weren't present when the observer was set up.
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const observeAll = () => {
      document
        .querySelectorAll('.reveal, .reveal-left, .reveal-right')
        .forEach((el) => {
          if (!el.classList.contains('visible')) observer.observe(el);
        });
    };

    observeAll();

    // Pick up elements added after the initial mount (filter changes, modals, etc.)
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, []);
}
