import { useEffect } from 'react';

/**
 * Scroll-reveal driver based on IntersectionObserver, with fail-safes.
 *
 * Why not GSAP ScrollTrigger for this: on phones the address bar shows/hides
 * while scrolling, which constantly changes the viewport height and made
 * ScrollTrigger start positions drift — reveals fired late or not at all.
 *
 * Fail-safe rules (content must NEVER stay invisible — a blank "What we
 * build" section on a real phone is what prompted these):
 *  1. CSS only hides [data-reveal] under html.reveal-armed, a class an
 *     inline script in index.html adds before first paint only when
 *     IntersectionObserver exists and motion is allowed. That script also
 *     disarms after 4s if this hook never runs (bundle failed), so the
 *     page falls back to plain visible content.
 *  2. The observer fires at threshold 0 with a positive bottom rootMargin,
 *     so elements reveal just before entering, and anything already above
 *     the viewport (fast fling / anchor jump) is revealed immediately.
 *  3. A rAF-throttled scroll/resize sweep reveals anything in or above the
 *     viewport even if the observer missed it, plus timed sweeps after
 *     mount for late layout shifts (fonts, 3D canvas).
 */
export default function useReveal(deps = []) {
  useEffect(() => {
    window.__tyRevealReady = true;
    const pending = () => document.querySelectorAll('[data-reveal]:not(.in)');
    if (!pending().length) return;

    const reveal = el => el.classList.add('in');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      pending().forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          // isIntersecting: entering. bottom < 0: already scrolled past
          // (fast fling or anchor jump) — reveal rather than leave blank.
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px 15% 0px' }
    );
    pending().forEach(el => io.observe(el));

    // Sweep: anything whose top is within (or above) the viewport + margin
    // gets revealed, whatever the observer did or didn't report.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      const limit = window.innerHeight * 1.15;
      pending().forEach(el => {
        if (el.getBoundingClientRect().top < limit) {
          reveal(el);
          io.unobserve(el);
        }
      });
    };
    const queueSweep = () => { if (!raf) raf = requestAnimationFrame(sweep); };
    window.addEventListener('scroll', queueSweep, { passive: true });
    window.addEventListener('resize', queueSweep);
    const timers = [400, 1200, 3000].map(ms => setTimeout(queueSweep, ms));
    queueSweep();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', queueSweep);
      window.removeEventListener('resize', queueSweep);
      timers.forEach(clearTimeout);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
