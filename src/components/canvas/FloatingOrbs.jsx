import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

function Orb({ position, color, speed, distort, scale }) {
  const mesh = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.position.y = position[1] + Math.sin(t * speed) * 0.6;
      mesh.current.rotation.z = t * speed * 0.3;
    }
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <sphereGeometry args={[1, 32, 32]} />
      <MeshDistortMaterial
        color={color}
        distort={distort}
        speed={2}
        roughness={0}
        transparent
        opacity={0.2}
      />
    </mesh>
  );
}

export default function FloatingOrbs() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#d64c07" />
      <pointLight position={[-5, -5, 5]} intensity={0.6} color="#ffb000" />

      <Orb position={[-3, 1, -2]}  color="#d64c07" speed={0.5} distort={0.4} scale={1.8} />
      <Orb position={[3, -1, -3]}  color="#ffb000" speed={0.35} distort={0.5} scale={2.2} />
      <Orb position={[0, 2, -4]}   color="#c42000" speed={0.6} distort={0.3} scale={1.2} />
      <Orb position={[-4, -2, -1]} color="#768200" speed={0.45} distort={0.45} scale={1.0} />
    </Canvas>
  );
}
