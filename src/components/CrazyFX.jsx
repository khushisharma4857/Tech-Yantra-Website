import { useEffect, useRef, useState } from 'react';
import ProjectCard from './ProjectCard';

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------- PRELOADER
   Agency-style entrance: wordmark letters rise, red bar fills, panel
   clips away. First load per session only, ~1.15s, tap to skip. */
export function Preloader() {
  const [gone, setGone] = useState(() => {
    try {
      return reduced() || sessionStorage.getItem('ty-intro') === '1';
    } catch {
      return reduced();
    }
  });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (gone) return;
    try { sessionStorage.setItem('ty-intro', '1'); } catch { /* private mode */ }
    const t1 = setTimeout(() => setLeaving(true), 950);
    const t2 = setTimeout(() => setGone(true), 1400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [gone]);

  if (gone) return null;
  const word = 'TECH YANTRA';
  return (
    <div
      className={`preloader${leaving ? ' leaving' : ''}`}
      aria-hidden="true"
      onPointerDown={() => setGone(true)}
    >
      <div className="preloader-word">
        {word.split('').map((ch, i) => (
          <span key={i} style={{ '--i': i }} className={ch === ' ' ? 'sp' : ''}>
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </div>
      <div className="preloader-sub">SOFTWARE STUDIO</div>
      <div className="preloader-bar"><span /></div>
    </div>
  );
}

/* ------------------------------------------------- POINTER FX (canvas)
   Desktop: red glow trail follows the cursor. Touch: glow + ripple
   follows the finger. One rAF loop, capped points, pauses when hidden. */
export function PointerFX() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reduced()) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w, h, raf, running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const points = [];
    const ripples = [];

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = e => {
      points.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (points.length > 26) points.shift();
    };
    const onDown = e => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 6, life: 1 });
      onMove(e);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    const onVis = () => { running = !document.hidden; if (running) loop(); };
    document.addEventListener('visibilitychange', onVis);

    const loop = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      // Trail: tapering glowing dots
      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        p.life -= 0.045;
        if (p.life <= 0) { points.splice(i, 1); continue; }
        const r = 26 * p.life;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        g.addColorStop(0, `rgba(227,6,19,${0.10 * p.life})`);
        g.addColorStop(1, 'rgba(227,6,19,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      }
      // Touch/click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.2; rp.life -= 0.035;
        if (rp.life <= 0) { ripples.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(227,6,19,${0.5 * rp.life})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.stroke();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-fx" aria-hidden="true" />;
}

/* --------------------------------------------- 3D COVERFLOW SHOWCASE
   Swipe/drag project carousel with coverflow rotation. Vertical page
   scroll is untouched (touch-action: pan-y); horizontal drag moves
   slides. Auto-advances, pauses on interaction / offscreen. */
export function Coverflow({ projects }) {
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0); // px offset while dragging
  const [dragging, setDragging] = useState(false);
  const startX = useRef(null);
  const wrapRef = useRef(null);
  const pausedUntil = useRef(0);
  const n = projects.length;

  const go = i => {
    setActive(((i % n) + n) % n);
    pausedUntil.current = Date.now() + 6000;
  };

  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => {
      if (Date.now() < pausedUntil.current || document.hidden) return;
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return; // offscreen
      setActive(a => (a + 1) % n);
    }, 3400);
    return () => clearInterval(id);
  }, [n]);

  const onDown = e => { startX.current = e.clientX; setDragging(true); };
  const onMove = e => {
    if (startX.current === null) return;
    setDrag(e.clientX - startX.current);
  };
  const onUp = () => {
    if (startX.current === null) return;
    if (drag < -48) go(active + 1);
    else if (drag > 48) go(active - 1);
    startX.current = null;
    setDragging(false);
    setDrag(0);
  };

  return (
    <div className="coverflow-wrap" ref={wrapRef}>
      <div
        className="coverflow"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={onUp}
        role="region"
        aria-label="Project showcase, swipe or use arrows"
      >
        {projects.map((project, i) => {
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const dragShift = drag / 320;
          const pos = off - dragShift;
          const abs = Math.abs(pos);
          const style = {
            transform: `translate(-50%, -50%) translateX(${pos * 62}%) translateZ(${-abs * 190}px) rotateY(${Math.max(-52, Math.min(52, -pos * 34))}deg) scale(${1 - Math.min(abs, 2) * 0.07})`,
            opacity: abs > 2.4 ? 0 : 1 - abs * 0.28,
            zIndex: 20 - Math.round(abs * 2),
            pointerEvents: off === 0 ? 'auto' : 'none',
            transition: dragging ? 'none' : undefined
          };
          return (
            <div key={project.title} className="coverflow-slide" style={style} aria-hidden={off !== 0}>
              <ProjectCard project={project} />
            </div>
          );
        })}
      </div>
      <div className="coverflow-nav">
        <button type="button" className="cf-btn" onClick={() => go(active - 1)} aria-label="Previous project">←</button>
        <div className="cf-dots">
          {projects.map((p, i) => (
            <button
              key={p.title}
              type="button"
              className={`cf-dot${i === active ? ' on' : ''}`}
              onClick={() => go(i)}
              aria-label={`Show ${p.title}`}
            />
          ))}
        </div>
        <button type="button" className="cf-btn" onClick={() => go(active + 1)} aria-label="Next project">→</button>
      </div>
      <p className="cf-hint" aria-hidden="true">swipe</p>
    </div>
  );
}
