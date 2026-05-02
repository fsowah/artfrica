import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collective from './components/Collective';
import TechStack from './components/TechStack';
import ProjectShowcase from './components/ProjectShowcase';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

import Globe from './components/canvas/Globe';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <div style={{ background: '#000000', minHeight: '100vh', position: 'relative' }}>
      <div className="noise-overlay" />
      
      {/* Cinematic 3D Scene Background */}
      <div style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: 1, 
        pointerEvents: 'none',
        background: 'radial-gradient(circle at 50% 50%, #0a0c10 0%, #000 70%)'
      }}>
        <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
          <ambientLight intensity={0.2} />
          <Globe scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar />
        <main>
          <Hero />
          <Collective />
          <TechStack />
          <ProjectShowcase />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
