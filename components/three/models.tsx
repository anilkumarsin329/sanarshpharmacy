"use client";
/* Every model is built in code: no downloaded meshes. Units: a product is about 2 tall, centred on the origin. */
import { RoundedBox } from "@react-three/drei";
import { useMemo, type ReactNode } from "react";
import * as THREE from "three";
import type { Kind } from "@/lib/data";

type V3 = [number, number, number];
export type Look = { kind: Kind; color: string; accent: string; name: string; brand: string; pack: string };

const v2 = (pts: number[][]) => pts.map(([x, y]) => new THREE.Vector2(x, y));
const font = () => getComputedStyle(document.body).fontFamily || "sans-serif";

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement("canvas");
  el.width = w; el.height = h;
  draw(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Printed label. `span` is the share of the width that faces the viewer (small on round packs). */
function useLabel(l: Look, w: number, h: number, span = 0.8, full = false) {
  const { name, brand, pack, color, accent } = l;
  return useMemo(() => canvasTexture(w, h, (c) => {
    const vw = w * span, x = (w - vw) / 2;
    c.fillStyle = full ? color : "#ffffff"; c.fillRect(0, 0, w, h);
    c.fillStyle = full ? "#ffffff" : color;
    c.beginPath(); c.moveTo(0, h * 0.68); c.bezierCurveTo(w * 0.35, h * 0.5, w * 0.6, h * 0.86, w, h * 0.62); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    c.fillStyle = accent;
    c.beginPath(); c.moveTo(0, h * 0.68); c.bezierCurveTo(w * 0.35, h * 0.5, w * 0.6, h * 0.86, w, h * 0.62); c.lineTo(w, h * 0.66); c.bezierCurveTo(w * 0.6, h * 0.9, w * 0.35, h * 0.55, 0, h * 0.72); c.fill();
    const ink = full ? "#ffffff" : "#06302f";
    let size = Math.min(h * 0.15, vw * 0.17);
    const lines = (s: number) => {
      c.font = `800 ${s}px ${font()}`;
      const out: string[] = []; let cur = "";
      for (const word of name.split(" ")) { const t = cur ? cur + " " + word : word; if (c.measureText(t).width > vw && cur) { out.push(cur); cur = word; } else cur = t; }
      return [...out, cur];
    };
    let ls = lines(size);
    while ((ls.length * size * 1.06 > h * 0.38 || ls.some((t) => c.measureText(t).width > vw)) && size > 12) { size *= 0.92; ls = lines(size); }
    c.textBaseline = "top";
    c.fillStyle = full ? "#ffffff" : color; c.font = `700 ${size * 0.48}px ${font()}`; c.fillText(brand, x, h * 0.09);
    c.fillStyle = ink; c.font = `800 ${size}px ${font()}`;
    ls.forEach((t, i) => c.fillText(t, x, h * 0.09 + size * 0.85 + i * size * 1.06));
    c.fillStyle = full ? color : "#ffffff"; c.font = `600 ${size * 0.44}px ${font()}`; c.fillText(pack, x, h * 0.88, vw);
  }), [name, brand, pack, color, accent, w, h, span, full]);
}

const Gloss = ({ color, rough = 0.28, opacity = 1 }: { color: string; rough?: number; opacity?: number }) => (
  <meshPhysicalMaterial color={color} roughness={rough} clearcoat={0.8} clearcoatRoughness={0.18} transparent={opacity < 1} opacity={opacity} />
);
const Metal = ({ color = "#d9dfe2", rough = 0.25 }) => <meshStandardMaterial color={color} metalness={0.95} roughness={rough} />;

function Lathe({ pts, children, ...p }: { pts: number[][]; children: ReactNode; position?: V3; rotation?: V3; scale?: number | V3 }) {
  const key = JSON.stringify(pts);
  const g = useMemo(() => new THREE.LatheGeometry(v2(JSON.parse(key)), 56), [key]);
  return <mesh geometry={g} castShadow receiveShadow {...p}>{children}</mesh>;
}
const drop = new THREE.SplineCurve(v2([[0, 0], [0.4, 0.06], [0.68, 0.28], [0.78, 0.62], [0.68, 1.0], [0.42, 1.42], [0.16, 1.85], [0, 2.12]])).getPoints(60).map((p) => [Math.max(0, p.x), p.y]);
function Cap({ r, h, color, ...p }: { r: number; h: number; color: string; position?: V3; rotation?: V3 }) {
  const g = useMemo(() => {
    const s = new THREE.Shape(), n = 44;
    for (let i = 0; i <= n * 4; i++) { const a = (i / (n * 4)) * Math.PI * 2, q = r - 0.012 + 0.014 * Math.cos(a * n); if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(q, 0); }
    return new THREE.ExtrudeGeometry(s, { depth: h - 0.06, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 4 }).rotateX(-Math.PI / 2).translate(0, 0.03, 0);
  }, [r, h]);
  return <mesh geometry={g} castShadow {...p}><Gloss color={color} rough={0.35} /></mesh>;
}
function Wrap({ look, r, h, y, res = 512, span }: { look: Look; r: number; h: number; y: number; res?: number; span?: number }) {
  const ratio = (2 * Math.PI * r) / h, H = res;
  const map = useLabel(look, Math.round(H * ratio), H, span ?? 0.215);
  return <mesh position={[0, y, 0]} rotation-y={Math.PI}><cylinderGeometry args={[r, r, h, 64, 1, true]} /><meshPhysicalMaterial map={map} roughness={0.42} clearcoat={0.4} /></mesh>;
}

function Bottle({ look }: { look: Look }) {
  return <group position-y={-1}>
    <Lathe pts={[[0, 0], [0.56, 0], [0.64, 0.07], [0.64, 1.3], [0.58, 1.44], [0.42, 1.53], [0.42, 1.66], [0, 1.66]]}><Gloss color="#f7faf8" /></Lathe>
    <Wrap look={look} r={0.646} h={1.05} y={0.68} />
    <Cap r={0.5} h={0.42} color={look.color} position={[0, 1.58, 0]} />
  </group>;
}
function Syrup({ look }: { look: Look }) {
  return <group position-y={-1.08}>
    <Lathe pts={[[0, 0], [0.48, 0], [0.55, 0.07], [0.55, 1.2], [0.47, 1.42], [0.26, 1.6], [0.24, 1.8], [0, 1.8]]}><meshPhysicalMaterial color="#7a3208" roughness={0.08} clearcoat={1} transparent opacity={0.95} /></Lathe>
    <Wrap look={look} r={0.557} h={0.92} y={0.63} />
    <Cap r={0.3} h={0.36} color="#ffffff" position={[0, 1.76, 0]} />
  </group>;
}
function Jar({ look }: { look: Look }) {
  return <group position-y={-0.86}>
    <Lathe pts={[[0, 0], [0.74, 0], [0.83, 0.08], [0.83, 1.12], [0.76, 1.24], [0, 1.24]]}><Gloss color={look.color} /></Lathe>
    <Wrap look={look} r={0.836} h={0.88} y={0.6} />
    <Cap r={0.82} h={0.44} color={look.accent} position={[0, 1.2, 0]} />
  </group>;
}
function Pump({ look }: { look: Look }) {
  return <group position-y={-1.12}>
    <Lathe pts={[[0, 0], [0.5, 0], [0.57, 0.07], [0.57, 1.28], [0.5, 1.46], [0.24, 1.56], [0.22, 1.62], [0, 1.62]]}><Gloss color={look.color} rough={0.3} /></Lathe>
    <Wrap look={look} r={0.577} h={0.98} y={0.68} />
    <Cap r={0.26} h={0.2} color="#ffffff" position={[0, 1.6, 0]} />
    <mesh position={[0, 1.9, 0]}><cylinderGeometry args={[0.06, 0.06, 0.3, 24]} /><Gloss color="#ffffff" /></mesh>
    <RoundedBox args={[0.34, 0.13, 0.3]} radius={0.06} position={[0, 2.08, 0]}><Gloss color="#ffffff" /></RoundedBox>
    <mesh position={[-0.3, 2.07, 0]} rotation-z={Math.PI / 2 + 0.14}><cylinderGeometry args={[0.05, 0.04, 0.4, 20]} /><Gloss color="#ffffff" /></mesh>
  </group>;
}
function Dropper({ look }: { look: Look }) {
  return <group position-y={-1.02} scale={1.08}>
    <Lathe pts={[[0, 0], [0.48, 0], [0.54, 0.06], [0.54, 0.92], [0.46, 1.06], [0.22, 1.14], [0.22, 1.22], [0, 1.22]]}><meshPhysicalMaterial color={look.color} roughness={0.1} clearcoat={1} /></Lathe>
    <Wrap look={look} r={0.547} h={0.74} y={0.49} />
    <Cap r={0.27} h={0.26} color="#f4f4f2" position={[0, 1.18, 0]} />
    <Lathe position={[0, 1.42, 0]} pts={[[0.17, 0], [0.17, 0.08], [0.14, 0.14], [0.16, 0.3], [0.12, 0.44], [0.05, 0.5], [0, 0.505]]}><meshStandardMaterial color="#20302f" roughness={0.6} /></Lathe>
  </group>;
}
function Tube({ look }: { look: Look }) {
  const map = useLabel(look, 1400, 900, 0.3, true);
  const g = useMemo(() => {
    const geo = new THREE.CylinderGeometry(0.5, 0.5, 1.7, 72, 30, true).rotateY(Math.PI), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + 0.85) / 1.7, e = t * t * (3 - 2 * t); p.setX(i, p.getX(i) * (1 + 0.3 * e)); p.setZ(i, p.getZ(i) * (1 - 0.96 * e)); }
    geo.computeVertexNormals();
    return geo;
  }, []);
  return <group position-y={0.18}>
    <mesh geometry={g} castShadow><meshPhysicalMaterial map={map} roughness={0.32} clearcoat={0.7} side={THREE.DoubleSide} /></mesh>
    <RoundedBox args={[1.32, 0.16, 0.05]} radius={0.02} position={[0, 0.91, 0]}><Gloss color={look.color} /></RoundedBox>
    <Cap r={0.44} h={0.36} color="#ffffff" position={[0, -1.2, 0]} />
  </group>;
}
export function Blister({ color, capsule = false, ...p }: { color: string; capsule?: boolean; position?: V3; rotation?: V3; scale?: number }) {
  return <group {...p}>
    <RoundedBox args={[0.92, 1.72, 0.035]} radius={0.016}><Metal color="#e3e8ea" rough={0.32} /></RoundedBox>
    {Array.from({ length: 10 }, (_, i) => <group key={i} position={[i % 2 ? 0.21 : -0.21, 0.64 - Math.floor(i / 2) * 0.32, 0.05]}>
      {capsule ? <mesh rotation-z={Math.PI / 2}><capsuleGeometry args={[0.075, 0.16, 8, 20]} /><Gloss color={color} /></mesh>
        : <mesh scale={[1, 1, 0.5]}><sphereGeometry args={[0.115, 28, 20]} /><Gloss color={color} /></mesh>}
      <mesh scale={[capsule ? 1.3 : 1, capsule ? 0.8 : 1, 0.62]}><sphereGeometry args={[0.142, 28, 20]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.2} roughness={0.05} clearcoat={1} depthWrite={false} /></mesh>
    </group>)}
  </group>;
}
function Carton({ look }: { look: Look }) {
  const front = useLabel(look, 660, 960, 0.82);
  const side = useMemo(() => canvasTexture(180, 960, (c) => { c.fillStyle = look.color; c.fillRect(0, 0, 180, 960); c.fillStyle = "#fff"; c.translate(116, 880); c.rotate(-Math.PI / 2); c.font = `800 62px ${font()}`; c.fillText(look.name, 0, 0, 800); }), [look.color, look.name]);
  return <group scale={1.06}>
    <mesh position={[-0.22, 0.05, -0.2]} rotation-y={0.32} castShadow receiveShadow>
      <boxGeometry args={[1.24, 1.82, 0.36]} />
      {[side, side, null, null, front, front].map((m, i) => <meshPhysicalMaterial key={i} attach={`material-${i}`} map={m} color={m ? "#fff" : look.color} roughness={0.45} clearcoat={0.35} />)}
    </mesh>
    {/tablet|capsule/.test(look.pack) && <Blister color={look.accent} capsule={/capsule/.test(look.pack)} position={[0.62, -0.3, 0.45]} rotation={[-0.16, -0.24, -0.16]} scale={0.7} />}
  </group>;
}
function Sachet({ look }: { look: Look }) {
  const map = useLabel(look, 760, 1000, 0.78, true);
  const [front, back] = useMemo(() => [1, -1].map((s) => {
    const g = new THREE.PlaneGeometry(1.42, 1.88, 40, 50), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.71, y = Math.min(1, Math.abs(p.getY(i)) / 0.82); p.setZ(i, s * 0.24 * (1 - x ** 4) * (1 - y ** 3) + Math.sin(x * 9 + y * 5) * 0.006); }
    g.computeVertexNormals();
    return g;
  }), []);
  return <group rotation-z={-0.05}>
    <mesh geometry={front} castShadow><meshPhysicalMaterial map={map} roughness={0.3} clearcoat={0.8} metalness={0.1} side={THREE.DoubleSide} /></mesh>
    <mesh geometry={back}><meshPhysicalMaterial color={look.color} roughness={0.3} side={THREE.DoubleSide} /></mesh>
  </group>;
}
function Inhaler({ look }: { look: Look }) {
  return <group rotation-z={0.12} position={[0.12, -0.05, 0]}>
    <RoundedBox args={[0.68, 1.5, 0.62]} radius={0.24} smoothness={6} position={[0, 0.02, 0]} castShadow><Gloss color={look.color} /></RoundedBox>
    <RoundedBox args={[0.85, 0.52, 0.56]} radius={0.2} smoothness={6} position={[-0.42, -0.62, 0]} rotation-z={0.22}><Gloss color={look.color} /></RoundedBox>
    <mesh position={[-0.86, -0.72, 0]} rotation-z={Math.PI / 2 + 0.22}><cylinderGeometry args={[0.27, 0.25, 0.34, 40]} /><Gloss color={look.accent} /></mesh>
    <mesh position={[0, 0.88, 0]}><cylinderGeometry args={[0.23, 0.23, 0.6, 40]} /><Metal /></mesh>
    <mesh position={[0, 1.19, 0]}><cylinderGeometry args={[0.19, 0.23, 0.05, 40]} /><Metal color="#eef2f3" /></mesh>
    <RoundedBox args={[0.42, 0.66, 0.02]} radius={0.009} position={[0, 0.16, 0.315]}><Gloss color="#ffffff" /></RoundedBox>
  </group>;
}
function Screen({ w, h, lines, position, rotation }: { w: number; h: number; lines: [string, number, number, number][]; position: V3; rotation?: V3 }) {
  const key = JSON.stringify(lines);
  const map = useMemo(() => canvasTexture(512, Math.round((512 * h) / w), (c) => {
    c.fillStyle = "#cfe8d8"; c.fillRect(0, 0, 512, 2000); c.fillStyle = "#06302f";
    for (const [t, x, y, s] of JSON.parse(key) as typeof lines) { c.font = `800 ${s}px ${font()}`; c.fillText(t, x, y); }
  }), [w, h, key]);
  return <mesh position={position} rotation={rotation}><planeGeometry args={[w, h]} /><meshStandardMaterial map={map} roughness={0.6} envMapIntensity={0.5} /></mesh>;
}
export function Thermometer({ look }: { look: Look }) {
  return <group rotation-z={-0.62}>
    <RoundedBox args={[0.46, 1.5, 0.24]} radius={0.115} smoothness={6} position={[0, 0.42, 0]} castShadow><Gloss color="#fbfdfc" /></RoundedBox>
    <RoundedBox args={[0.48, 0.42, 0.26]} radius={0.12} smoothness={6} position={[0, 0.98, 0]}><Gloss color={look.color} /></RoundedBox>
    <Lathe position={[0, -1.02, 0]} pts={[[0, 0], [0.05, 0.02], [0.065, 0.1], [0.08, 0.4], [0.19, 0.78], [0, 0.78]]}><Gloss color={look.color} /></Lathe>
    <Lathe position={[0, -1.16, 0]} pts={[[0, 0], [0.045, 0.02], [0.062, 0.08], [0.062, 0.26], [0, 0.26]]}><Metal /></Lathe>
    <group position={[0, 0.36, 0.125]} rotation-z={Math.PI / 2}><Screen w={0.62} h={0.28} position={[0, 0, 0]} lines={[["98.4°F", 60, 175, 130]]} /></group>
    <mesh position={[0, 0.98, 0.135]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.1, 0.1, 0.03, 32]} /><Gloss color="#ffffff" /></mesh>
  </group>;
}
function BpMonitor({ look }: { look: Look }) {
  const hose = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.6, -0.4, 0.1], [-1.0, -0.62, 0.2], [-1.05, -0.2, -0.3], [-0.5, 0.35, -0.75]].map((p) => new THREE.Vector3(...p))), 50, 0.035, 12), []);
  return <group position={[0.12, -0.12, 0]}>
    <group rotation-x={-0.42} position={[0.1, -0.3, 0.3]}>
      <RoundedBox args={[1.5, 1.14, 0.34]} radius={0.14} smoothness={6} castShadow><Gloss color="#fbfdfc" /></RoundedBox>
      <RoundedBox args={[0.98, 0.94, 0.02]} radius={0.009} position={[-0.18, 0, 0.172]}><Gloss color={look.color} /></RoundedBox>
      <Screen w={0.86} h={0.82} position={[-0.18, 0, 0.186]} lines={[["118", 150, 190, 190], ["76", 220, 360, 170], ["♥ 72", 260, 460, 74]]} />
      <mesh position={[0.52, -0.2, 0.18]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.15, 0.15, 0.05, 40]} /><Gloss color={look.accent} /></mesh>
      <mesh position={[0.52, 0.24, 0.18]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.09, 0.09, 0.04, 32]} /><Gloss color="#c4d3ce" /></mesh>
    </group>
    <group position={[-0.18, 0.5, -0.75]} rotation={[0, 0.5, Math.PI / 2]}>
      <mesh castShadow><cylinderGeometry args={[0.56, 0.56, 1.25, 56, 1, true]} /><meshStandardMaterial color={look.color} roughness={0.85} side={THREE.DoubleSide} /></mesh>
      <mesh><cylinderGeometry args={[0.57, 0.57, 0.16, 56, 1, true]} /><meshStandardMaterial color={look.accent} roughness={0.8} side={THREE.DoubleSide} /></mesh>
    </group>
    <mesh geometry={hose}><meshStandardMaterial color="#26403e" roughness={0.6} /></mesh>
  </group>;
}
function Oximeter({ look }: { look: Look }) {
  return <group rotation={[0.35, -0.5, 0.1]} scale={1.15}>
    <RoundedBox args={[0.98, 0.42, 1.5]} radius={0.19} smoothness={6} position={[0, 0.25, 0]} rotation-x={0.07} castShadow><Gloss color={look.color} /></RoundedBox>
    <RoundedBox args={[0.98, 0.4, 1.5]} radius={0.19} smoothness={6} position={[0, -0.27, 0]} rotation-x={-0.07} castShadow><Gloss color="#f7faf9" /></RoundedBox>
    <Screen w={0.66} h={0.86} position={[0, 0.468, -0.02]} rotation={[-Math.PI / 2 + 0.07, 0, 0]} lines={[["SpO₂", 40, 110, 80], ["98", 40, 350, 260], ["72 bpm", 40, 560, 100]]} />
    <mesh position={[0, 0.0, 0.72]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.2, 0.24, 0.2, 32]} /><meshStandardMaterial color="#1a2c2b" roughness={0.8} /></mesh>
  </group>;
}
function Glucometer({ look }: { look: Look }) {
  return <group rotation={[0, 0.25, -0.1]}>
    <RoundedBox args={[1.05, 1.72, 0.32]} radius={0.15} smoothness={6} castShadow><Gloss color={look.color} /></RoundedBox>
    <RoundedBox args={[0.88, 1.0, 0.03]} radius={0.014} position={[0, 0.2, 0.16]}><Gloss color="#1c2437" /></RoundedBox>
    <Screen w={0.76} h={0.84} position={[0, 0.2, 0.18]} lines={[["104", 80, 290, 210], ["mg/dL", 180, 420, 90]]} />
    {[-0.24, 0, 0.24].map((x, i) => <mesh key={x} position={[x, -0.55, 0.17]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.085, 0.085, 0.05, 32]} /><Gloss color={i === 1 ? look.accent : "#ffffff"} /></mesh>)}
    <RoundedBox args={[0.2, 0.55, 0.03]} radius={0.012} position={[0, -1.04, 0]}><Gloss color="#ffffff" /></RoundedBox>
    <mesh position={[0, -1.25, 0.02]}><sphereGeometry args={[0.055, 20, 20]} /><Gloss color="#c4282d" rough={0.05} /></mesh>
  </group>;
}
function Bandage({ look }: { look: Look }) {
  const [spiral, weave] = useMemo(() => {
    const s = new THREE.Shape(), a: THREE.Vector2[] = [], b: THREE.Vector2[] = [];
    for (let i = 0; i <= 420; i++) { const t = (i / 420) * Math.PI * 2 * 7, r = 0.14 + t * 0.0135; a.push(new THREE.Vector2(Math.cos(t) * r, Math.sin(t) * r)); b.push(new THREE.Vector2(Math.cos(t) * (r + 0.062), Math.sin(t) * (r + 0.062))); }
    a.push(new THREE.Vector2(0.74, -0.35), new THREE.Vector2(0.95, -0.7), new THREE.Vector2(1.35, -0.74)); b.push(new THREE.Vector2(0.81, -0.33), new THREE.Vector2(0.98, -0.635), new THREE.Vector2(1.35, -0.67));
    s.setFromPoints([...a, ...b.reverse()]);
    const tex = canvasTexture(64, 64, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 64, 64); c.fillStyle = "#d8cbbb"; for (let i = 0; i < 64; i += 8) { c.fillRect(i, 0, 2, 64); c.fillRect(0, i, 64, 2); } });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 3);
    return [new THREE.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: false }).translate(0, 0, -0.5), tex];
  }, []);
  return <group rotation={[0.25, 0.65, 0]} position={[-0.22, 0.05, 0]} scale={0.98}><mesh geometry={spiral} castShadow receiveShadow><meshStandardMaterial color={look.color} map={weave} roughness={0.95} side={THREE.DoubleSide} /></mesh></group>;
}
function Kit({ look }: { look: Look }) {
  return <group position-y={-0.12}>
    <RoundedBox args={[2.0, 1.4, 0.66]} radius={0.17} smoothness={6} castShadow><Gloss color={look.color} /></RoundedBox>
    <mesh position={[0, 0.0, 0.34]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.44, 0.44, 0.03, 56]} /><Gloss color="#ffffff" /></mesh>
    <RoundedBox args={[0.17, 0.56, 0.04]} radius={0.015} position={[0, 0, 0.365]}><Gloss color={look.color} /></RoundedBox>
    <RoundedBox args={[0.56, 0.17, 0.04]} radius={0.015} position={[0, 0, 0.366]}><Gloss color={look.color} /></RoundedBox>
    <mesh position={[0, 0.7, 0]}><torusGeometry args={[0.36, 0.06, 20, 48, Math.PI]} /><Gloss color="#ffffff" /></mesh>
    {[-0.66, 0.66].map((x) => <RoundedBox key={x} args={[0.2, 0.26, 0.07]} radius={0.03} position={[x, 0.02, 0.34]}><Metal /></RoundedBox>)}
  </group>;
}
const kinds: Record<Kind, (p: { look: Look }) => ReactNode> = {
  carton: Carton, bottle: Bottle, syrup: Syrup, jar: Jar, pump: Pump, dropper: Dropper, tube: Tube, inhaler: Inhaler, sachet: Sachet,
  thermometer: Thermometer, bpmonitor: BpMonitor, oximeter: Oximeter, glucometer: Glucometer, bandage: Bandage, kit: Kit,
};
export function ProductModel({ look }: { look: Look }) {
  const M = kinds[look.kind];
  return <M look={look} />;
}

/* ---------- Brand objects ---------- */
export function Capsule({ a = "#ffffff", b = "#4bac33", ...p }: { a?: string; b?: string; position?: V3; rotation?: V3; scale?: number }) {
  const half = (r: number) => [[r, 0], [r, 0.42], ...Array.from({ length: 13 }, (_, i) => { const t = (i / 12) * (Math.PI / 2); return [Math.max(0, r * Math.cos(t)), 0.42 + r * Math.sin(t)]; })];
  return <group {...p}>
    <Lathe pts={half(0.33)}><Gloss color={a} rough={0.12} /></Lathe>
    <Lathe pts={half(0.35)} rotation={[Math.PI, 0, 0]} position={[0, 0.1, 0]}><Gloss color={b} rough={0.12} /></Lathe>
  </group>;
}
export function Tablet({ color = "#ffffff", ...p }: { color?: string; position?: V3; rotation?: V3; scale?: number }) {
  return <group {...p}>
    <Lathe pts={[[0, -0.13], [0.3, -0.12], [0.39, -0.07], [0.41, 0], [0.39, 0.07], [0.3, 0.12], [0.03, 0.13], [0, 0.13]]}><Gloss color={color} rough={0.4} /></Lathe>
    <mesh position={[0, 0.125, 0]}><boxGeometry args={[0.6, 0.016, 0.03]} /><meshStandardMaterial color="#9fb8ae" /></mesh>
  </group>;
}
function extrude(shape: THREE.Shape, depth: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 8, curveSegments: 40 });
  g.center();
  return g;
}
function crossShape(w: number, l: number, r: number) {
  const s = new THREE.Shape(), k = 0.05;
  s.moveTo(-w + r, l); s.lineTo(w - r, l); s.quadraticCurveTo(w, l, w, l - r); s.lineTo(w, w + k); s.quadraticCurveTo(w, w, w + k, w);
  s.lineTo(l - r, w); s.quadraticCurveTo(l, w, l, w - r); s.lineTo(l, -w + r); s.quadraticCurveTo(l, -w, l - r, -w); s.lineTo(w + k, -w); s.quadraticCurveTo(w, -w, w, -w - k);
  s.lineTo(w, -l + r); s.quadraticCurveTo(w, -l, w - r, -l); s.lineTo(-w + r, -l); s.quadraticCurveTo(-w, -l, -w, -l + r); s.lineTo(-w, -w - k); s.quadraticCurveTo(-w, -w, -w - k, -w);
  s.lineTo(-l + r, -w); s.quadraticCurveTo(-l, -w, -l, -w + r); s.lineTo(-l, w - r); s.quadraticCurveTo(-l, w, -l + r, w); s.lineTo(-w - k, w); s.quadraticCurveTo(-w, w, -w, w + k);
  s.lineTo(-w, l - r); s.quadraticCurveTo(-w, l, -w + r, l);
  return s;
}
function leafShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.5, -0.5); s.bezierCurveTo(-0.62, 0.2, -0.1, 0.5, 0.55, 0.55); s.bezierCurveTo(0.55, -0.1, 0.2, -0.62, -0.5, -0.5);
  return s;
}
/** The logo mark as a solid object. */
export function BrandCross() {
  const { cross, leaf, vein, swoosh } = useMemo(() => {
    const c = extrude(crossShape(0.56, 1.5, 0.3), 0.34, 0.12), p = c.attributes.position, col = new Float32Array(p.count * 3);
    const teal = new THREE.Color("#017a78"), mid = new THREE.Color("#0b9a74"), lime = new THREE.Color("#62bb2c"), t = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const k = THREE.MathUtils.clamp((p.getY(i) + p.getX(i) * 0.45 + 1.7) / 3.4, 0, 1); if (k < 0.5) t.lerpColors(teal, mid, k * 2); else t.lerpColors(mid, lime, k * 2 - 1); t.toArray(col, i * 3); }
    c.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const V = (a: V3[]) => new THREE.CatmullRomCurve3(a.map((q) => new THREE.Vector3(...q)));
    return {
      cross: c, leaf: extrude(leafShape(), 0.08, 0.07),
      vein: new THREE.TubeGeometry(V([[-0.42, -0.42, 0.13], [-0.05, 0, 0.14], [0.32, 0.36, 0.13]]), 20, 0.018, 8),
      swoosh: new THREE.TubeGeometry(V([[1.0, 0.72, 0.3], [0.35, 0.68, 0.33], [-0.35, 0.36, 0.33], [-0.76, -0.2, 0.33], [-0.72, -0.9, 0.3], [-0.42, -1.46, 0.22]]), 90, 0.085, 14),
    };
  }, []);
  return <group>
    <mesh geometry={cross} castShadow receiveShadow><meshPhysicalMaterial vertexColors roughness={0.2} clearcoat={1} clearcoatRoughness={0.08} /></mesh>
    <mesh geometry={swoosh}><Gloss color="#ffffff" rough={0.15} /></mesh>
    <group position={[1.16, 1.12, 0.25]} rotation={[0, -0.2, 0.08]} scale={0.86}><mesh geometry={leaf} castShadow><Gloss color="#6cc02f" rough={0.2} /></mesh><mesh geometry={vein}><Gloss color="#d9f3b5" /></mesh></group>
    <Capsule position={[0.26, -0.1, 0.62]} rotation={[0, 0, -0.78]} scale={0.8} />
  </group>;
}

export type IconName = "cold-fever" | "diabetes" | "heart" | "digestion" | "skin" | "joints" | "immunity" | "sleep";
export function ConcernModel({ name }: { name: IconName }) {
  const g = useMemo(() => {
    const s = new THREE.Shape();
    if (name === "heart") { s.moveTo(0, -0.95); s.bezierCurveTo(-0.5, -0.5, -1.1, -0.1, -1.05, 0.42); s.bezierCurveTo(-1, 0.98, -0.25, 1.05, 0, 0.5); s.bezierCurveTo(0.25, 1.05, 1, 0.98, 1.05, 0.42); s.bezierCurveTo(1.1, -0.1, 0.5, -0.5, 0, -0.95); }
    else if (name === "immunity") { s.moveTo(0, 1.05); s.quadraticCurveTo(0.45, 0.78, 0.92, 0.76); s.bezierCurveTo(0.95, -0.1, 0.75, -0.7, 0, -1.1); s.bezierCurveTo(-0.75, -0.7, -0.95, -0.1, -0.92, 0.76); s.quadraticCurveTo(-0.45, 0.78, 0, 1.05); }
    else if (name === "sleep") { s.absarc(0, 0, 1, 0.9, Math.PI * 2 - 0.9, false); s.absarc(0.55, 0, 0.786, -1.48, 1.48, true); }
    else if (name === "joints") { s.moveTo(-0.17, 0.6); s.bezierCurveTo(-0.62, 0.55, -0.62, 1.15, -0.2, 1.05); s.quadraticCurveTo(0, 0.98, 0, 0.92); s.quadraticCurveTo(0, 0.98, 0.2, 1.05); s.bezierCurveTo(0.62, 1.15, 0.62, 0.55, 0.17, 0.6); s.quadraticCurveTo(0.1, 0, 0.17, -0.6); s.bezierCurveTo(0.62, -0.55, 0.62, -1.15, 0.2, -1.05); s.quadraticCurveTo(0, -0.98, 0, -0.92); s.quadraticCurveTo(0, -0.98, -0.2, -1.05); s.bezierCurveTo(-0.62, -1.15, -0.62, -0.55, -0.17, -0.6); s.quadraticCurveTo(-0.1, 0, -0.17, 0.6); }
    else return null;
    return extrude(s, 0.3, 0.16);
  }, [name]);
  const plus = useMemo(() => extrude(crossShape(0.12, 0.38, 0.05), 0.05, 0.03), []);
  const leaf = useMemo(() => extrude(leafShape(), 0.1, 0.09), []);
  if (name === "cold-fever") return <Thermometer look={{ kind: "thermometer", color: "#ef6a4c", accent: "", name: "", brand: "", pack: "" }} />;
  if (name === "diabetes") return <group position-y={-1.05}><Lathe pts={drop}><Gloss color="#d2303a" rough={0.08} /></Lathe></group>;
  if (name === "digestion") return <group><group rotation-z={0.25} scale={1.5} position={[0.1, 0.1, 0]}><mesh geometry={leaf}><Gloss color="#62bb2c" /></mesh></group><group scale={1.05} position={[-0.5, -0.45, 0.4]} rotation-z={0.7}><mesh geometry={leaf}><Gloss color="#0b9a74" /></mesh></group></group>;
  if (name === "skin") return <group><mesh><sphereGeometry args={[0.62, 48, 40]} /><Gloss color="#ffb81c" rough={0.2} /></mesh>{Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 0.96, Math.sin(a) * 0.96, 0]} rotation-z={a - Math.PI / 2}><capsuleGeometry args={[0.085, 0.18, 8, 20]} /><Gloss color="#ff9a1c" /></mesh>; })}</group>;
  const color = { heart: "#e3434a", immunity: "#0b9a74", sleep: "#5a63c9", joints: "#f3e6cf" }[name];
  return <group><mesh geometry={g!}><Gloss color={color} rough={0.15} /></mesh>{name === "immunity" && <mesh geometry={plus} position={[0, 0.02, 0.36]} scale={1.3}><Gloss color="#ffffff" /></mesh>}{name === "sleep" && <mesh position={[0.5, 0.1, 0.1]}><sphereGeometry args={[0.17, 24, 24]} /><Gloss color="#ffd66b" /></mesh>}</group>;
}

/* ---------- Delivery story ---------- */
export function Clipboard() {
  const map = useMemo(() => canvasTexture(640, 860, (c) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 640, 860); c.fillStyle = "#028d7a"; c.fillRect(0, 0, 640, 26);
    c.fillStyle = "#06302f"; c.font = `800 120px ${font()}`; c.fillText("Rx", 56, 190);
    c.fillStyle = "#c5d8d0"; [[250, 110, 320], [250, 150, 220], [120, 300, 430], [120, 335, 280], [120, 440, 390], [120, 475, 310], [120, 580, 430], [120, 615, 200]].forEach(([x, y, w]) => c.fillRect(x, y, w, 16));
    c.fillStyle = "#4bac33"; [305, 445, 585].forEach((y) => { c.beginPath(); c.arc(78, y + 10, 20, 0, 7); c.fill(); });
    c.strokeStyle = "#1d4f91"; c.lineWidth = 7; c.beginPath(); c.moveTo(380, 770); c.bezierCurveTo(420, 690, 440, 830, 480, 745); c.bezierCurveTo(500, 720, 520, 800, 580, 740); c.stroke();
  }), []);
  return <group>
    <RoundedBox args={[1.6, 2.1, 0.1]} radius={0.05} smoothness={5} castShadow><Gloss color="#0b7d70" /></RoundedBox>
    <mesh position={[0, -0.06, 0.06]}><planeGeometry args={[1.38, 1.84]} /><meshStandardMaterial map={map} roughness={0.8} /></mesh>
    <RoundedBox args={[0.62, 0.2, 0.14]} radius={0.05} position={[0, 1.0, 0.08]}><Metal /></RoundedBox>
  </group>;
}
export function CheckedPack() {
  return <group>
    <group position={[-0.45, 0.05, -0.3]} rotation-y={0.3}><Bottle look={{ kind: "bottle", color: "#028d7a", accent: "#4bac33", name: "Sealed & checked", brand: "Sanarsh", pack: "By a pharmacist" }} /></group>
    <group position={[0.72, -0.5, 0.45]} scale={0.52} rotation-y={-0.2}><ConcernModel name="immunity" /></group>
  </group>;
}
export function Parcel() {
  const cross = useMemo(() => extrude(crossShape(0.12, 0.34, 0.07), 0.02, 0.01), []);
  return <group position-y={-0.15}>
    <RoundedBox args={[1.8, 1.3, 1.4]} radius={0.04} castShadow receiveShadow><meshStandardMaterial color="#d7a670" roughness={0.85} /></RoundedBox>
    <mesh><boxGeometry args={[0.34, 1.312, 1.412]} /><meshPhysicalMaterial color="#4bac33" roughness={0.35} clearcoat={0.6} /></mesh>
    <mesh geometry={cross} position={[0.55, -0.12, 0.715]}><Gloss color="#028d7a" /></mesh>
    <mesh position={[-0.52, 0.2, 0.708]}><planeGeometry args={[0.5, 0.34]} /><meshStandardMaterial color="#ffffff" /></mesh>
  </group>;
}
export function Van() {
  const cross = useMemo(() => extrude(crossShape(0.13, 0.38, 0.08), 0.03, 0.015), []);
  const cab = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.95, 0); s.lineTo(0.95, 0.42); s.quadraticCurveTo(0.92, 0.55, 0.78, 0.58); s.lineTo(0.55, 1.02); s.quadraticCurveTo(0.5, 1.1, 0.4, 1.1); s.lineTo(0, 1.1); return new THREE.ExtrudeGeometry(s, { depth: 0.98, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5 }).translate(0, 0, -0.49); }, []);
  const glass = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0.12, 0.6); s.lineTo(0.64, 0.6); s.lineTo(0.45, 0.98); s.lineTo(0.12, 0.98); return new THREE.ShapeGeometry(s); }, []);
  return <group position={[-0.1, -0.1, 0]} rotation-y={-0.35} scale={0.95}>
    <RoundedBox args={[1.75, 1.35, 1.2]} radius={0.1} position={[-0.5, 0.22, 0]} castShadow><Gloss color="#ffffff" /></RoundedBox>
    <mesh position={[-0.5, -0.28, 0]}><boxGeometry args={[1.76, 0.18, 1.21]} /><Gloss color="#4bac33" /></mesh>
    <mesh geometry={cross} position={[-0.5, 0.32, 0.615]}><Gloss color="#028d7a" /></mesh>
    <mesh geometry={cab} position={[0.42, -0.45, 0]} castShadow><Gloss color="#028d7a" /></mesh>
    <mesh geometry={glass} position={[0.42, -0.45, 0.545]}><meshPhysicalMaterial color="#0a2f35" roughness={0.05} clearcoat={1} /></mesh>
    {[-1.0, 0.95].flatMap((x) => [-0.5, 0.5].map((z) => <group key={`${x}${z}`} position={[x, -0.5, z]} rotation-x={Math.PI / 2}>
      <mesh><cylinderGeometry args={[0.27, 0.27, 0.22, 40]} /><meshStandardMaterial color="#17211f" roughness={0.8} /></mesh>
      <mesh><cylinderGeometry args={[0.14, 0.14, 0.235, 32]} /><Metal /></mesh>
    </group>))}
    <mesh position={[1.42, -0.12, 0.36]}><sphereGeometry args={[0.08, 20, 20]} /><meshStandardMaterial color="#fff3c4" emissive="#ffd766" emissiveIntensity={1.2} /></mesh>
  </group>;
}
