"use client";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useState, type ReactNode } from "react";
import * as THREE from "three";
import { concerns, products } from "@/lib/data";
import { BrandCross, Clipboard, ConcernModel, Parcel, ProductModel, Van, type IconName } from "@/components/three/models";
import { HeroRig } from "@/components/three/scenes";
import { Studio } from "@/components/three/stage";

type Job = { file: string; size: number; view: number; node: ReactNode; dark?: boolean };
const round = new Set(["bottle", "syrup", "jar", "pump", "dropper", "tube"]);
const jobs: Job[] = [
  ...products.map((p) => ({ file: `p/${p.slug}`, size: 560, view: 2.75, node: <group rotation={[0.1, round.has(p.kind) ? -0.04 : -0.3, 0]}><ProductModel look={p} /></group> })),
  ...concerns.map((c) => ({ file: `i/${c.slug}`, size: 320, view: 3, node: <group rotation={[0.1, -0.4, 0]}><ConcernModel name={c.slug as IconName} /></group> })),
  { file: "s/parcel", size: 720, view: 2.7, node: <group rotation={[0.35, -0.5, 0]}><Parcel /></group> },
  { file: "s/clipboard", size: 720, view: 2.9, node: <group rotation={[0.16, -0.2, 0]}><Clipboard /></group> },
  { file: "s/van", size: 720, view: 3.4, node: <group rotation={[0.12, 0, 0]}><Van /></group> },
  { file: "s/cross", size: 720, view: 3.8, node: <group rotation={[0.08, -0.4, 0]}><BrandCross /></group> },
  { file: "s/hero", size: 1100, view: 4.35, node: <HeroRig />, dark: true },
];
function Shot({ job, done }: { job: Job; done: () => void }) {
  const { gl, scene } = useThree();
  useEffect(() => {
    let live = true;
    (async () => {
      await document.fonts.ready;
      await new Promise((r) => setTimeout(r, 60));
      if (!live) return;
      const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      gl.setPixelRatio(1); gl.setSize(job.size, job.size, false);
      cam.position.set(0, 0, job.view / 2 / Math.tan((cam.fov * Math.PI) / 360)); cam.updateMatrixWorld();
      gl.render(scene, cam);
      const data = gl.domElement.toDataURL("image/webp", 0.9);
      await fetch("/studio/save", { method: "POST", body: JSON.stringify({ file: job.file, data }) });
      if (live) done();
    })();
    return () => { live = false; };
  }, [job, done, gl, scene]);
  return null;
}
export function Baker() {
  const [i, setI] = useState(0);
  const job = jobs[i];
  const [next] = useState(() => () => setI((n) => n + 1));
  return <main className="wrap py-10"><h1 className="h2" id="bake-status">{job ? `Rendering ${i + 1} of ${jobs.length}` : "All images saved"}</h1>
    <div className="mt-6 size-[420px] bg-mint">{job && <Canvas camera={{ fov: 30, position: [0, 0, 8] }} gl={{ toneMapping: THREE.NeutralToneMapping, preserveDrawingBuffer: true, alpha: true }}><Studio key={String(!!job.dark)} dark={job.dark} /><group key={job.file}>{job.node}</group><Shot key={job.file + "s"} job={job} done={next} /></Canvas>}</div>
  </main>;
}
