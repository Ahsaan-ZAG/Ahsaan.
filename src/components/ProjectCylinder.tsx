import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Project } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';

function Card({ project, position, rotation, width }: { project: Project; position: [number, number, number]; rotation: number; width: number }) {
  const texture = useTexture(project.image);
  texture.colorSpace = THREE.SRGBColorSpace;
  return <mesh position={position} rotation={[0, rotation, 0]}><planeGeometry args={[width, width * .625]} /><meshBasicMaterial map={texture} side={THREE.DoubleSide}/></mesh>;
}
function Cylinder({ items, index }: { items: Project[]; index: number }) {
  const ref = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const width = Math.min(3.2, viewport.width * .7);
  const radius = items.length > 2 ? Math.max(width * .75, (width * 1.12) / (2 * Math.tan(Math.PI / items.length))) : width * .8;
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, -index * Math.PI * 2 / items.length, 5, delta); });
  return <group ref={ref}>{items.map((item, i) => { const angle = i * Math.PI * 2 / items.length; return <Card key={item.id} project={item} width={width} position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius - radius]} rotation={angle}/>; })}</group>;
}
export default function ProjectCylinder({ items, index, onChange }: { items: Project[]; index: number; onChange: (index: number) => void }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  useEffect(() => { const node = wrapper.current; if (!node) return; const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' }); observer.observe(node); return () => observer.disconnect(); }, []);
  useEffect(() => { if (paused || reduced || !visible || items.length < 2) return; const timer = window.setInterval(() => onChange((index + 1) % items.length), 7000); return () => window.clearInterval(timer); }, [paused, reduced, visible, index, items.length, onChange]);
  return <div ref={wrapper} className="cylinder-wrap" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} onPointerDown={event => { start.current = event.clientX; }} onPointerUp={event => { if (start.current !== null && Math.abs(event.clientX - start.current) > 40) onChange((index + (event.clientX < start.current ? 1 : -1) + items.length) % items.length); start.current = null; }} onKeyDown={event => { if (event.key === 'ArrowRight') onChange((index + 1) % items.length); if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length); }} tabIndex={0} aria-label="Project carousel. Use left and right arrow keys or swipe to browse.">
    {visible && <Canvas camera={{ position: [0, 0, 5.8], fov: 45 }} dpr={[1, 1.25]}><Suspense fallback={null}><Cylinder items={items} index={index}/></Suspense></Canvas>}
  </div>;
}
