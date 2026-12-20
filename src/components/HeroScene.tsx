import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useMemo, useRef } from 'react';
import { Edges, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { tierConfigs } from '../config/scene';

function Sculpture({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const particles = useMemo(() => {
    const positions = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i++) {
      const angle = i * 2.39996;
      const radius = 1.8 + (i % 17) / 13;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = Math.sin(i * 5.3) * 1.4;
    }
    return positions;
  }, []);
  useFrame((state, delta) => {
    if (!group.current || reduced || document.hidden) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
  });
  return <>
    <ambientLight intensity={1.3} />
    <directionalLight position={[3, 4, 5]} intensity={4} color="#e3ffb0" />
    <pointLight position={[-3, -2, 3]} intensity={25} color="#94d63b" />
    <Float speed={reduced ? 0 : 1.1} floatIntensity={0.25} rotationIntensity={0.1}>
      <group ref={group}>
        <mesh rotation={[0.2, 0.1, 0.1]}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshStandardMaterial color="#93c64b" emissive="#456e18" emissiveIntensity={0.8} metalness={0.62} roughness={0.27} flatShading />
          <Edges color="#ddff9d" threshold={10} />
        </mesh>
        <mesh rotation={[0.2, 0.1, 0.1]} scale={1.12}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial color="#c7f36a" wireframe transparent opacity={0.34} />
        </mesh>
        <mesh rotation={[1.2, 0.3, 0.4]}><torusGeometry args={[1.72, 0.006, 8, 100]} /><meshBasicMaterial color="#a8df58" /></mesh>
        <mesh rotation={[0.7, 0.9, 0.2]}><torusGeometry args={[1.95, 0.004, 8, 100]} /><meshBasicMaterial color="#719643" /></mesh>
        {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[Math.cos(i * 2.4) * (1.65 + i % 3 * .15), Math.sin(i * 2.4) * (1.65 + i % 3 * .15), Math.sin(i * 5) * .7]} rotation={[i, i * 2, 0]}><octahedronGeometry args={[0.045 + (i % 3) * 0.025, 0]} /><meshBasicMaterial color="#c7f36a" /></mesh>)}
      </group>
    </Float>
    <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[particles, 3]} /></bufferGeometry><pointsMaterial color="#bdf374" size={0.018} transparent opacity={0.75} sizeAttenuation /></points>
  </>;
}

export default function HeroScene() {
  const reduced = useReducedMotion();
  const tier = usePerformanceTier();
  return <Canvas camera={{ position: [0, 0, 5.7], fov: 45 }} dpr={tierConfigs[tier].dpr} gl={{ alpha: true, antialias: true }} aria-hidden="true">
    <Suspense fallback={null}><Sculpture reduced={reduced} /></Suspense>
  </Canvas>;
}
