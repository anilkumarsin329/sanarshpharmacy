"use client";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { BrandCross, Capsule, CheckedPack, Clipboard, Parcel, ProductModel, Tablet, Van, type Look } from "./models";
import { Bob, Stage, Turn, prefersStill } from "./stage";

const poster = (src: string, cls = "") => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" className={`size-full object-contain ${cls}`} />
);

const floaters: { t: "c" | "t"; p: [number, number, number]; r: [number, number, number]; s: number; a?: string; b?: string }[] = [
  { t: "c", p: [-2.7, 1.5, -0.8], r: [0.3, 0, 0.9], s: 0.62, b: "#ffb81c" },
  { t: "c", p: [2.75, -1.25, 0.5], r: [0.2, 0.3, -0.6], s: 0.74, b: "#14b39b" },
  { t: "c", p: [-2.35, -1.75, 0.9], r: [0.4, 0, 0.5], s: 0.72, b: "#b9ea5a" },
  { t: "c", p: [2.6, 1.95, -1.6], r: [0, 0.2, 1.3], s: 0.7, a: "#b9ea5a", b: "#ffffff" },
  { t: "c", p: [0.35, 2.55, -1.8], r: [0.4, 0, -1.1], s: 0.58, b: "#ef6a4c" },
  { t: "c", p: [-3.7, -0.2, -2.4], r: [0.1, 0.4, 0.2], s: 0.75, b: "#4bac33" },
  { t: "t", p: [-1.75, 2.35, -0.6], r: [1.1, 0.2, 0.4], s: 0.72 },
  { t: "t", p: [2.95, 0.35, -0.5], r: [0.9, 0, -0.5], s: 0.66, a: "#ffe3a3" },
  { t: "t", p: [0.75, -2.3, 0.7], r: [0.7, 0.3, 0.3], s: 0.78 },
  { t: "t", p: [-2.95, 0.55, 0.4], r: [1.3, 0.2, -0.3], s: 0.52, a: "#d4f0dc" },
  { t: "t", p: [1.7, -2.6, -1.8], r: [1.2, 0.5, 0.2], s: 0.8, a: "#8fdccb" },
];
/** Fits the composition to any canvas shape and leans it towards the pointer. */
export function HeroRig() {
  const g = useRef<THREE.Group>(null);
  const aim = useRef({ x: 0, y: 0 });
  const { width, height } = useThree((s) => s.viewport);
  useEffect(() => {
    if (prefersStill()) return;
    const f = (e: PointerEvent) => { aim.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 }; };
    window.addEventListener("pointermove", f);
    return () => window.removeEventListener("pointermove", f);
  }, []);
  useFrame((_, dt) => {
    if (!g.current) return;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, aim.current.x * 0.5, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, aim.current.y * 0.3, 3, dt);
  });
  return <group ref={g} scale={Math.min(width / 6.9, height / 5.9)}>
    <Turn sway={0.3} tilt={0.06}><group rotation={[0, -0.28, 0]}><BrandCross /></group></Turn>
    {floaters.map((f, i) => <Bob key={i} position={f.p} rotation={f.r} scale={f.s} seed={i * 1.7} speed={0.7 + (i % 3) * 0.2} amount={0.16} spin={0.35}>
      {f.t === "c" ? <Capsule a={f.a} b={f.b} /> : <Tablet color={f.a} />}
    </Bob>)}
  </group>;
}
export function HeroScene() {
  return <Stage dark z={9} fov={36} className="grab size-full" label="The Sanarsh cross with floating capsules and tablets. Drag to turn it." poster={poster("/s/hero.webp")}><HeroRig /></Stage>;
}

const spots = [Clipboard, CheckedPack, Parcel, Van];
function StoryRig({ progress }: { progress: RefObject<number> }) {
  const ring = useRef<THREE.Group>(null);
  const items = useRef<(THREE.Group | null)[]>([]);
  const { width, height } = useThree((s) => s.viewport);
  useFrame(({ clock }, dt) => {
    if (!ring.current) return;
    const at = progress.current * (spots.length - 1), snap = Math.round(at), k = THREE.MathUtils.lerp(at, snap, 0.7);
    ring.current.rotation.y = THREE.MathUtils.damp(ring.current.rotation.y, (-k * Math.PI) / 2, 5, dt);
    items.current.forEach((g, i) => {
      if (!g) return;
      const near = Math.max(0, 1 - Math.abs(k - i));
      g.rotation.y = Math.sin(clock.elapsedTime * 0.8) * 0.16 * near - 0.2;
      g.position.y = 0.12 + Math.sin(clock.elapsedTime * 1.2) * 0.05 * near;
      g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, 0.6 + near * 0.5, 6, dt));
    });
  });
  const R = 2.5;
  return <group scale={Math.min(width / 3.9, height / 3.9, 1.35)} rotation-x={0.16}>
    <group ref={ring} position={[0, 0.1, -R]}>
      {spots.map((S, i) => { const a = (i * Math.PI) / 2; return <group key={i} position={[Math.sin(a) * R, 0, Math.cos(a) * R]} rotation-y={a}><group ref={(el) => { items.current[i] = el; }}><S /></group>
        <mesh position={[0, -1.42, 0]} receiveShadow><cylinderGeometry args={[1.5, 1.56, 0.2, 80]} /><meshPhysicalMaterial color="#ffffff" roughness={0.35} clearcoat={0.6} /></mesh>
        <mesh position={[0, -1.315, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[1.34, 1.38, 80]} /><meshStandardMaterial color="#4bac33" /></mesh>
      </group>; })}
    </group>
  </group>;
}
export function StoryScene({ progress }: { progress: RefObject<number> }) {
  return <Stage z={8.5} className="size-full" label="A turntable showing a prescription, a pharmacist-checked pack, a sealed parcel and a delivery van" poster={poster("/s/clipboard.webp", "p-10")}><StoryRig progress={progress} /></Stage>;
}

function Fit({ children, w = 2.5, h = 2.75 }: { children: React.ReactNode; w?: number; h?: number }) {
  const { width, height } = useThree((s) => s.viewport);
  return <group scale={Math.min(width / w, height / h)}>{children}</group>;
}
export function ProductScene({ look, image, className = "" }: { look: Look; image: string; className?: string }) {
  return <Stage className={`grab ${className}`} label={`${look.name}, 3D view. Drag to turn it.`} poster={poster(image, "p-[6%]")}><Fit><Turn sway={0.4}><ProductModel look={look} /></Turn></Fit></Stage>;
}
export function ParcelScene({ className = "" }: { className?: string }) {
  return <Stage className={`grab ${className}`} label="A sealed Sanarsh parcel. Drag to turn it." poster={poster("/s/parcel.webp", "p-[12%]")}><Fit w={4} h={3.4}><Turn sway={0.5} tilt={0.3}><Parcel /></Turn>
    {floaters.slice(0, 8).map((f, i) => <Bob key={i} position={[f.p[0] * 0.62, f.p[1] * 0.62, f.p[2] - 0.4]} rotation={f.r} scale={f.s * 0.55} seed={i} amount={0.14} spin={0.5}>{f.t === "c" ? <Capsule a={f.a} b={f.b} /> : <Tablet color={f.a ?? "#d4f0dc"} />}</Bob>)}
  </Fit></Stage>;
}
export function CrossScene({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return <Stage dark={dark} className={`grab ${className}`} label="The Sanarsh cross in 3D. Drag to turn it." poster={poster("/s/cross.webp", "p-[10%]")}><Fit w={4} h={4}><Turn sway={0.5}><BrandCross /></Turn></Fit></Stage>;
}
