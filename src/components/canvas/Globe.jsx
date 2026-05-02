import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

export default function Globe({ scrollProgress = 0 }) {
  const globeRef = useRef();
  const atmosphereRef = useRef();
  
  // Create a digital grid texture procedurally
  const gridTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#00a3ff';
    ctx.lineWidth = 2;
    
    // Draw vertical lines
    for(let i = 0; i <= 512; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
    }
    // Draw horizontal lines
    for(let i = 0; i <= 512; i += 32) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
    
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }, []);

  useFrame((state) => {
    if (globeRef.current) {
      // Continuous rotation
      globeRef.current.rotation.y += 0.002;
      
      // Scroll-responsive positioning
      // At scroll 0 (Hero): Center, slightly lower
      // At scroll > 0: Moves down and scales or moves to side
      const yPos = -2.5 + (scrollProgress * -5);
      const zPos = 0 + (scrollProgress * -2);
      const scale = 2.5 - (scrollProgress * 0.5);
      
      globeRef.current.position.y = THREE.MathUtils.lerp(globeRef.current.position.y, yPos, 0.1);
      globeRef.current.position.z = THREE.MathUtils.lerp(globeRef.current.position.z, zPos, 0.1);
      globeRef.current.scale.setScalar(THREE.MathUtils.lerp(globeRef.current.scale.x, scale, 0.1));
    }
  });

  return (
    <group>
      {/* Main Globe */}
      <Sphere ref={globeRef} args={[1, 64, 64]} position={[0, -2.5, 0]} scale={2.5}>
        <meshStandardMaterial 
          map={gridTexture} 
          emissive="#00a3ff" 
          emissiveIntensity={0.5}
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.9}
        />
        
        {/* Internal core glow */}
        <Sphere args={[0.95, 32, 32]}>
          <meshBasicMaterial color="#004488" transparent opacity={0.3} />
        </Sphere>
      </Sphere>

      {/* Atmospheric Glow */}
      <Sphere args={[2.8, 64, 64]} position={[0, -2.5, 0]}>
        <meshBasicMaterial 
          color="#00a3ff" 
          transparent 
          opacity={0.05} 
          side={THREE.BackSide} 
        />
      </Sphere>

      {/* Ambient Lights for the globe */}
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00a3ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff8a00" />
    </group>
  );
}
