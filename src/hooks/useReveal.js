import { useEffect } from 'react';

/**
 * Scroll-reveal driver based on IntersectionObserver.
 *
 * Why not GSAP ScrollTrigger for this: on phones the address bar shows/hides
 * while scrolling, which constantly changes the viewport height and made
 * ScrollTrigger start positions drift — reveals fired late or not at all,
 * which is exactly the "phone par scroll effect nahi aata" complaint.
 * IntersectionObserver is immune to that: the browser itself reports when an
 * element crosses into view, on every device.
 *
 * Usage: put data-reveal="up|left|right|scale|clip" on elements, optionally
 * style={{ '--d': '0.1s' }} for stagger delay. The .in class is added once.
 */
export default function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.in)');
    if (!els.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      // Fire a little before the element is fully on screen so the motion
      // is visible while scrolling, not after it has already passed.
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    els.forEach(el => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
