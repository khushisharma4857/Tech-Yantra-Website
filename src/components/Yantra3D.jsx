import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import logoUrl from '../assets/logo.png';

/**
 * Interactive 3D hero emblem: a wireframe torus-knot "yantra" with a solid
 * core, two orbit rings and five satellite nodes (WEB / AI / ERP / CRM / APP
 * are labelled by HTML chips overlaid in HomePage).
 *
 * Interaction:
 * - Drag horizontally (mouse or finger) to spin it; it keeps a little
 *   momentum and eases back to a gentle auto-rotate. Vertical touch still
 *   scrolls the page (touch-action: pan-y on the wrapper).
 * - Scrolling the page tilts/parallaxes the whole emblem.
 *
 * Performance: lazy-loaded chunk (three.js is shared with the Antigravity
 * background), pixel ratio capped, render loop paused when off-screen or
 * the tab is hidden, and fully static under prefers-reduced-motion.
 */

const RED = '#E30613';
const INK = '#111111';

function Emblem({ dragRef, tiltRef, reduced }) {
  const group = useRef(null);
  const spin = useRef(null);
  const badge = useRef(null);
  const knot = useRef(null);
  const invalidate = useThree(s => s.invalidate);

  // Khushi's actual Y-mark, exactly as supplied — never redrawn. It sits
  // at the centre of the emblem and stays upright/readable while the
  // wireframe instrument spins around it.
  const logoTexture = useMemo(() => {
    const tex = new THREE.TextureLoader().load(logoUrl, () => invalidate());
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [invalidate]);
  useEffect(() => () => logoTexture.dispose(), [logoTexture]);
  const ringA = useRef(null);
  const ringB = useRef(null);
  const nodes = useRef(null);
  const velocity = useRef(0.35); // rad/s, eases back to idle speed

  const nodePositions = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return [Math.cos(a) * 2.35, Math.sin(a) * 0.62, Math.sin(a) * 2.35];
      }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const drag = dragRef.current;

    if (drag.active) {
      velocity.current = drag.velocity;
    } else {
      // Ease spin speed back to a calm idle rotation.
      velocity.current = THREE.MathUtils.lerp(velocity.current, 0.35, dt * 1.4);
    }

    if (spin.current) {
      spin.current.rotation.y += velocity.current * dt;
    }
    if (badge.current) {
      // Gentle sway only — the mark itself never spins away or mirrors.
      badge.current.rotation.z = Math.sin(t * 0.6) * 0.03;
      const bs = 1 + Math.sin(t * 1.1) * 0.015;
      badge.current.scale.setScalar(bs);
    }
    if (group.current) {
      // Scroll parallax: emblem leans back and drifts up as hero leaves.
      // Device tilt (gyroscope) or pointer position adds a lean on top, so
      // the emblem feels held in the hand, not pasted on the page.
      const scroll = Math.min(window.scrollY / window.innerHeight, 1);
      const tilt = tiltRef.current;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        0.18 + scroll * 0.55 + tilt.x,
        dt * 6
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        tilt.z,
        dt * 6
      );
      group.current.position.y = Math.sin(t * 0.9) * 0.07 + scroll * 0.5;
      const s = 1 - scroll * 0.12;
      group.current.scale.setScalar(s);
    }
    if (knot.current) {
      knot.current.rotation.z = t * 0.12;
      knot.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.25;
    if (ringB.current) ringB.current.rotation.z = -t * 0.18;
    if (nodes.current) nodes.current.rotation.y = -t * 0.22;
  });

  return (
    <group ref={group} rotation={[0.18, 0, 0]}>
      {/* Everything that spins lives in here; the logo badge below sits
          outside it so the mark stays upright while this rotates. */}
      <group ref={spin}>
      {/* Wireframe knot — the "instrument" */}
      <mesh ref={knot}>
        <torusKnotGeometry args={[1.15, 0.34, 180, 24]} />
        <meshBasicMaterial color={RED} wireframe transparent opacity={0.55} />
      </mesh>
      {/* Orbit rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.35, 0, 0]}>
        <torusGeometry args={[2.05, 0.012, 8, 140]} />
        <meshBasicMaterial color={INK} transparent opacity={0.5} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.8, 0.5, 0]}>
        <torusGeometry args={[2.3, 0.01, 8, 140]} />
        <meshBasicMaterial color={RED} transparent opacity={0.65} />
      </mesh>
      {/* Satellite nodes */}
      <group ref={nodes}>
        {nodePositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.09, 20, 20]} />
            <meshStandardMaterial
              color={i % 2 ? INK : RED}
              roughness={0.3}
              metalness={0.4}
            />
          </mesh>
        ))}
      </group>
      </group>
      {/* Logo badge at the core: white disc + ink ring, her Y-mark on top.
          Slightly forward of centre so the wireframe reads as orbiting
          behind/around it instead of scribbling over the mark. */}
      <group ref={badge} position={[0, 0, 0.38]}>
        {/* depthTest off + renderOrder: the badge is the coin at the centre
            of the instrument — always clean and readable, wireframe and
            orbit rings pass behind it instead of scribbling over the mark. */}
        <mesh renderOrder={10}>
          <circleGeometry args={[0.74, 64]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={1} depthTest={false} />
        </mesh>
        <mesh renderOrder={11}>
          <torusGeometry args={[0.74, 0.016, 10, 96]} />
          <meshBasicMaterial color={INK} transparent opacity={0.85} depthTest={false} />
        </mesh>
        <mesh position={[0, 0, 0.02]} renderOrder={12}>
          <planeGeometry args={[1.28, 1.28]} />
          <meshBasicMaterial map={logoTexture} transparent toneMapped={false} depthTest={false} />
        </mesh>
      </group>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} />
      <pointLight position={[-5, -3, 4]} intensity={18} color={RED} />
      {reduced ? null : null}
    </group>
  );
}

export default function Yantra3D() {
  const wrapRef = useRef(null);
  const dragRef = useRef({ active: false, lastX: 0, velocity: 0.35, lastT: 0 });
  const tiltRef = useRef({ x: 0, z: 0 });
  const [needsTiltPermission, setNeedsTiltPermission] = useState(
    () =>
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function' &&
      // Only phones/tablets: desktop Chrome also exposes the API, and
      // "tilt your phone" on a laptop screen looks broken.
      window.matchMedia('(pointer: coarse)').matches
  );
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden
  );
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Pause rendering when the hero is scrolled past — a phone GPU should not
  // burn battery animating something nobody can see.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Gyroscope lean. Android/desktop browsers fire deviceorientation
  // freely; iOS needs a user-gesture permission, so we show a small
  // "tilt" button only there and never nag. Pointer position is the
  // fallback everywhere else.
  useEffect(() => {
    if (reduced) return;
    const onOrient = e => {
      if (e.beta == null || e.gamma == null) return;
      tiltRef.current.x = THREE.MathUtils.clamp((e.beta - 45) / 90, -0.45, 0.45);
      tiltRef.current.z = THREE.MathUtils.clamp(-e.gamma / 90, -0.45, 0.45);
    };
    if (typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function') {
      window.__tyEnableTilt = async () => {
        try {
          if (await DeviceOrientationEvent.requestPermission() === 'granted') {
            window.addEventListener('deviceorientation', onOrient);
            setNeedsTiltPermission(false);
          }
        } catch { /* denied: pointer fallback still works */ }
      };
    } else {
      window.addEventListener('deviceorientation', onOrient);
    }
    const onPointer = e => {
      if (e.pointerType === 'touch') return;
      tiltRef.current.x = (e.clientY / window.innerHeight - 0.5) * 0.35;
      tiltRef.current.z = -(e.clientX / window.innerWidth - 0.5) * 0.35;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      window.removeEventListener('deviceorientation', onOrient);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [reduced]);

  const onPointerDown = e => {
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      velocity: dragRef.current.velocity,
      lastT: performance.now()
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = e => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const now = performance.now();
    const dx = e.clientX - drag.lastX;
    const dt = Math.max(now - drag.lastT, 1) / 1000;
    drag.velocity = THREE.MathUtils.clamp((dx / 140) / dt, -7, 7);
    drag.lastX = e.clientX;
    drag.lastT = now;
  };
  const endDrag = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      ref={wrapRef}
      className="yantra-3d"
      role="img"
      aria-label="Interactive 3D Tech Yantra emblem. Drag sideways to spin it."
      onPointerDown={reduced ? undefined : onPointerDown}
      onPointerMove={reduced ? undefined : onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        camera={{ position: [0, 0.4, 6.4], fov: 42 }}
        dpr={[1, 1.75]}
        frameloop={reduced ? 'demand' : inView && tabVisible ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Emblem dragRef={dragRef} tiltRef={tiltRef} reduced={reduced} />
      </Canvas>
      {needsTiltPermission && (
        <button
          type="button"
          className="tilt-btn"
          onClick={e => { e.stopPropagation(); window.__tyEnableTilt?.(); }}
          onPointerDown={e => e.stopPropagation()}
        >
          tilt your phone
        </button>
      )}
    </div>
  );
}
