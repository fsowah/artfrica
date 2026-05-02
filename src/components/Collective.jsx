import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cardScatter = [
  { x: -200, y: 150, z: 300, rotX: 45, rotY: -45, rotZ: 20, scale: 0.4 },
  { x: 0, y: -250, z: 400, rotX: -30, rotY: 0, rotZ: -15, scale: 0.3 },
  { x: 200, y: 150, z: 300, rotX: 35, rotY: 45, rotZ: 10, scale: 0.5 },
];

const Card = ({ title, role, bio, index }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const scatter = cardScatter[index];
    
    gsap.set(cardRef.current, {
      x: scatter.x,
      y: scatter.y,
      z: scatter.z,
      rotationX: scatter.rotX,
      rotationY: scatter.rotY,
      rotationZ: scatter.rotZ,
      scale: scatter.scale,
      opacity: 0,
    });

    const ctx = gsap.context(() => {
      gsap.to(cardRef.current, {
        x: 0, y: 0, z: 0,
        rotationX: 0, rotationY: 0, rotationZ: 0,
        scale: 1,
        opacity: 1,
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 100%',
          end: 'top 50%',
          scrub: 1.5,
        }
      });
    });
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      style={{
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '40px',
        transformStyle: 'preserve-3d',
        transition: 'border-color 0.3s ease',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      <div style={{ transform: 'translateZ(30px)' }}>
        <div style={{ 
          fontFamily: 'var(--font-mono)', 
          fontSize: '10px', 
          color: 'var(--primary)', 
          letterSpacing: '0.2em',
          marginBottom: '16px' 
        }}>{role}</div>
        <h3 style={{ 
          fontFamily: 'var(--font-serif)', 
          fontSize: '32px', 
          color: '#fff', 
          marginBottom: '24px',
          fontWeight: 400
        }}>{title}</h3>
        <p style={{ 
          fontSize: '15px', 
          color: 'var(--text-muted)', 
          lineHeight: 1.7,
          fontWeight: 300
        }}>{bio}</p>
      </div>
    </div>
  );
};

export default function Collective() {
  const containerRef = useRef(null);

  return (
    <section 
      id="collections" 
      ref={containerRef} 
      className="section"
      style={{ background: 'transparent' }}
    >
      <div style={{ maxWidth: '800px', marginBottom: '100px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--primary)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--primary)', letterSpacing: '0.2em' }}>THE_COLLECTIVE</span>
        </div>
        <h2 style={{ fontSize: 'clamp(40px, 8vw, 72px)', marginBottom: '32px' }}>
          Engineering <span className="serif" style={{ fontStyle: 'italic', color: 'var(--secondary)' }}>Digital</span> Horizons
        </h2>
        <p style={{ fontSize: '18px', color: 'var(--text-muted)', fontWeight: 300 }}>
          Artfrica Studios is a decentralized network of masters operating at the bleeding edge 
          of space-age creative engineering.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '32px',
        perspective: '1200px',
      }}>
        <Card 
          title="DEEP SPACE SYSTEMS" 
          role="INFRASTRUCTURE"
          bio="High-performance backend architectures designed for zero-latency data transmission across the digital void."
          index={0}
        />
        <Card 
          title="NEBULA INTERFACES" 
          role="EXPERIENCE_DESIGN"
          bio="Crafting fluid, organic user interfaces that feel like navigating through the cosmos."
          index={1}
        />
        <Card 
          title="ORBITAL PROTOCOLS" 
          role="INTEGRATION"
          bio="Securing digital assets through cryptographic standards that defy conventional limits."
          index={2}
        />
      </div>
    </section>
  );
}
