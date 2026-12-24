import { useEffect } from 'react';

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------- SCRAMBLE / DECODE TEXT
   Section tags decode letter-by-letter when scrolled into view. */
export function useScramble() {
  useEffect(() => {
    if (reduced()) return;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$';
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const el = entry.target;
        const final = el.dataset.scramble;
        let frame = 0;
        const total = Math.max(14, final.length * 1.6);
        const tick = () => {
          frame++;
          const settled = Math.floor((frame / total) * final.length);
          el.textContent = final.split('').map((c, i) =>
            i < settled || c === ' ' ? c : chars[Math.floor(Math.random() * chars.length)]
          ).join('');
          if (frame < total) requestAnimationFrame(tick);
          else el.textContent = final;
        };
        tick();
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-scramble]').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ------------------------------------------------------- MAGNETIC BTNS
   Primary buttons lean toward the cursor (desktop) with spring-back. */
export function useMagnetic() {
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer: fine)').matches) return;
    const cleanups = [];
    document.querySelectorAll('.btn-primary').forEach(el => {
      const move = e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px) scale(1.03)`;
      };
      const leave = () => { el.style.transform = ''; };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      });
    });
    return () => cleanups.forEach(fn => fn());
  }, []);
}

/* ---------------------------------------------- SCROLL VELOCITY FX
   Marquee + kinetic type skew and stretch with scroll speed; settles
   back to rest. transform-only, one rAF, pauses when tab hidden. */
export function useScrollVelocity() {
  useEffect(() => {
    if (reduced()) return;
    const targets = document.querySelectorAll('.kinetic-track, .marquee-track');
    if (!targets.length) return;
    let lastY = window.scrollY, vel = 0, raf, running = true;
    const loop = () => {
      if (!running) return;
      const y = window.scrollY;
      vel += ((y - lastY) - vel) * 0.12;
      lastY = y;
      const skew = Math.max(-9, Math.min(9, vel * 0.35));
      const scaleY = 1 + Math.min(0.22, Math.abs(vel) * 0.006);
      targets.forEach(t => {
        t.style.setProperty('--vel-skew', skew.toFixed(2) + 'deg');
        t.style.setProperty('--vel-scale', scaleY.toFixed(3));
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    const onVis = () => { running = !document.hidden; if (running) loop(); };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
}

