import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles({ count = 2200 }) {
  const mesh = useRef();

  const [positions, colors, scattered] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sct = new Float32Array(count * 3); // scattered positions

    for (let i = 0; i < count; i++) {
      // Final assembled position (sphere)
      const r = 10 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Scattered position (explosion outward)
      const explosionScale = 2.5 + Math.random() * 1.5;
      sct[i * 3]     = pos[i * 3] * explosionScale + (Math.random() - 0.5) * 15;
      sct[i * 3 + 1] = pos[i * 3 + 1] * explosionScale + (Math.random() - 0.5) * 15;
      sct[i * 3 + 2] = pos[i * 3 + 2] * explosionScale + (Math.random() - 0.5) * 15;

      // Artfrica brand colors: Terracotta, Amber, Deep Red
      const roll = Math.random();
      if (roll < 0.4) {
        col[i * 3] = 0.84; col[i * 3 + 1] = 0.3; col[i * 3 + 2] = 0.03; // Terracotta
      } else if (roll < 0.7) {
        col[i * 3] = 1.0; col[i * 3 + 1] = 0.69; col[i * 3 + 2] = 0.0; // Amber
      } else if (roll < 0.85) {
        col[i * 3] = 0.77; col[i * 3 + 1] = 0.13; col[i * 3 + 2] = 0.0; // Deep Red
      } else {
        col[i * 3] = 0.46; col[i * 3 + 1] = 0.51; col[i * 3 + 2] = 0.0; // Olive
      }
    }
    return [pos, col, sct];
  }, [count]);

  // Store the assembled positions for lerp
  const assembledPositions = useRef(new Float32Array(positions));
  const scatteredPositions = useRef(new Float32Array(scattered));
  const scrollProgress = useRef(0);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!mesh.current) return;

    // Scroll-driven assembly: 0 = fully scattered, 1 = fully assembled
    // We read scrollY from window (clamped 0–1 over first viewport height)
    const rawScroll = typeof window !== 'undefined' ? window.scrollY : 0;
    const target = Math.min(rawScroll / (window.innerHeight * 0.8), 1);
    scrollProgress.current += (target - scrollProgress.current) * 0.05;
    const p = scrollProgress.current;

    const posAttr = mesh.current.geometry.attributes.position;
    const arr = posAttr.array;
    const assembled = assembledPositions.current;
    const sctArr = scatteredPositions.current;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Lerp from scattered to assembled based on scroll
      arr[i3]     = sctArr[i3]     + (assembled[i3]     - sctArr[i3])     * p;
      arr[i3 + 1] = sctArr[i3 + 1] + (assembled[i3 + 1] - sctArr[i3 + 1]) * p;
      arr[i3 + 2] = sctArr[i3 + 2] + (assembled[i3 + 2] - sctArr[i3 + 2]) * p;

      // Add subtle organic wave when assembled
      arr[i3 + 1] += Math.sin(t * 0.4 + i * 0.01) * (0.3 * p);
    }
    posAttr.needsUpdate = true;

    // Slow rotation
    mesh.current.rotation.y = t * 0.03 + rawScroll * 0.0001;
    mesh.current.rotation.x = Math.sin(t * 0.02) * 0.1 + rawScroll * 0.0001;

    // Mouse tilt
    const mx = (state.mouse.x * Math.PI) / 16;
    mesh.current.rotation.z = mx * 0.15;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(scattered), 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function GridPlane() {
  const mesh = useRef();
  
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      // Subtle ripple based on time and mouse
      mesh.current.position.y = -6 + Math.sin(t * 0.5) * 0.1;
      mesh.current.rotation.x = Math.PI / 2 + state.mouse.y * 0.05;
      mesh.current.rotation.z = state.mouse.x * 0.05;
    }
  });

  return (
    <group position={[0, -6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper
        ref={mesh}
        args={[100, 50, '#d64c07', '#1a1200']}
        opacity={0.3}
        transparent
      />
    </group>
  );
}

export default function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 14], fov: 60 }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <Particles count={2200} />
      <GridPlane />
    </Canvas>
  );
}
