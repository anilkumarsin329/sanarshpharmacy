"use client";
import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

/** Studio lighting built from soft boxes, so nothing is fetched from a CDN. */
export function Studio({ dark = false }: { dark?: boolean }) {
  return <>
    <ambientLight intensity={dark ? 0.35 : 0.5} />
    <directionalLight position={[-4, 6, 6]} intensity={dark ? 1.5 : 1.3} />
    <directionalLight position={[5, -2, 3]} intensity={0.3} color="#b9ea9a" />
    <Environment resolution={256} frames={1} environmentIntensity={dark ? 0.75 : 0.62}>
      <color attach="background" args={[dark ? "#0b5a52" : "#c3d3cb"]} />
      <Lightformer intensity={5} position={[-4, 4, 5]} scale={[5, 3, 1]} target={[0, 0, 0]} />
      <Lightformer intensity={3} position={[5, 1, 3]} scale={[1.2, 7, 1]} target={[0, 0, 0]} />
      <Lightformer intensity={2.4} position={[0, 6, -3]} scale={[9, 3, 1]} target={[0, 0, 0]} />
      <Lightformer intensity={1.6} color="#b9ea5a" position={[-5, -3, 1]} scale={[3, 3, 1]} target={[0, 0, 0]} />
    </Environment>
  </>;
}

class Guard extends Component<{ children: ReactNode; fallback: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  render() { return this.state.bad ? this.props.fallback : this.props.children; }
}

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Mounts a WebGL canvas only while it is near the viewport, and pauses it off screen.
 * `poster` stays visible until the first frame, and remains if WebGL is unavailable.
 */
export function Stage({ children, poster, className = "", z = 6, fov = 34, dark, label }: { children: ReactNode; poster?: ReactNode; className?: string; z?: number; fov?: number; dark?: boolean; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = box.current!;
    const a = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (!e.isIntersecting) setReady(false); }, { rootMargin: "400px" });
    const b = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    a.observe(el); b.observe(el);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  // Next keeps visited pages alive but hidden, so release the GPU context when this one is hidden.
  useLayoutEffect(() => () => { setNear(false); setReady(false); }, []);
  return <div ref={box} role="img" aria-label={label} className={`relative ${className}`}>
    <div className={`absolute inset-0 ${ready ? "opacity-0" : ""}`}>{poster}</div>
    {near && <Guard fallback={null}>
      <Canvas className={`!absolute inset-0 ${ready ? "" : "opacity-0"}`} style={{ touchAction: "pan-y" }} dpr={[1, 1.75]} frameloop={seen ? "always" : "never"} camera={{ position: [0, 0, z], fov }} gl={{ toneMapping: THREE.NeutralToneMapping, antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <Studio dark={dark} />
        {children}
        <FirstFrame done={() => setReady(true)} />
      </Canvas>
    </Guard>}
  </div>;
}
function FirstFrame({ done }: { done: () => void }) {
  const n = useRef(0);
  useFrame(() => { if (n.current < 3 && ++n.current === 3) done(); });
  return null;
}

/** Drag sideways to turn; otherwise it sways or turns slowly. */
export function Turn({ children, sway = 0.35, auto = 0, tilt = 0.1 }: { children: ReactNode; sway?: number; auto?: number; tilt?: number }) {
  const g = useRef<THREE.Group>(null);
  const s = useRef({ down: false, x: 0, y: 0, ry: 0, rx: 0, v: 0, idle: 0 });
  const hook = useRef<THREE.Group>(null);
  const still = useRef(false);
  useEffect(() => { still.current = prefersStill(); }, []);
  const attached = useRef<HTMLElement | null>(null);
  const off = useRef<() => void>(() => {});
  useEffect(() => () => off.current(), []);
  useFrame(({ gl, clock }, dt) => {
    const st = s.current;
    if (attached.current !== gl.domElement) {
      off.current();
      const el = gl.domElement; attached.current = el;
      const down = (e: PointerEvent) => { st.down = true; st.x = e.clientX; st.y = e.clientY; };
      const move = (e: PointerEvent) => { if (!st.down) return; const dx = e.clientX - st.x; st.v = dx * 0.01; st.ry += st.v; st.rx = THREE.MathUtils.clamp(st.rx + (e.clientY - st.y) * 0.005, -0.6, 0.6); st.x = e.clientX; st.y = e.clientY; st.idle = 0; };
      const up = () => { st.down = false; };
      el.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      off.current = () => { el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
    }
    if (!st.down) {
      st.idle += dt; st.v *= 0.94; st.ry += st.v;
      if (still.current) st.v = 0; else if (auto) st.ry += dt * auto;
      if (st.idle > 2.5) st.rx *= 0.97;
    }
    if (g.current) { g.current.rotation.y = st.ry + (still.current ? 0 : Math.sin(clock.elapsedTime * 0.7) * sway); g.current.rotation.x = st.rx + tilt; }
  });
  return <group ref={hook}><group ref={g}>{children}</group></group>;
}
export function Bob({ children, speed = 1, amount = 0.1, spin = 0, seed = 0, ...p }: { children: ReactNode; speed?: number; amount?: number; spin?: number; seed?: number; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  const g = useRef<THREE.Group>(null);
  const still = useRef(false);
  useEffect(() => { still.current = prefersStill(); }, []);
  useFrame(({ clock }) => {
    if (!g.current || still.current) return;
    const t = clock.elapsedTime * speed + seed;
    g.current.position.y = Math.sin(t) * amount;
    g.current.rotation.set(Math.sin(t * 0.6) * spin, Math.cos(t * 0.5) * spin, Math.sin(t * 0.4) * spin);
  });
  return <group {...p}><group ref={g}>{children}</group></group>;
}
