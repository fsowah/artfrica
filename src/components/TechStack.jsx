import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const techs = [
  'THREE.JS', 'WebGL', 'GLSL', 'Vulkan', 'React', 'GSAP', 'Framer', 'Next.js',
  'WASM', 'Rust', 'Python', 'Go', 'Redis', 'Docker', 'AWS', 'Supabase'
];

export default function TechStack() {
  const containerRef = useRef(null);

  const doubled = [...techs, ...techs];

  return (
    <section 
      id="process" 
      ref={containerRef} 
      style={{ 
        padding: '160px 0', 
        background: 'transparent',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ padding: '0 var(--side-pad)', maxWidth: 'var(--container-max)', margin: '0 auto 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--primary)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--primary)', letterSpacing: '0.2em' }}>TECHNOLOGY_STACK</span>
        </div>
        <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', maxWidth: '800px', marginBottom: '32px' }}>
          Propelling digital <span className="serif" style={{ color: 'var(--primary)' }}>experiences</span> with orbital precision.
        </h2>
      </div>

      {/* Marquee Track 1 */}
      <div style={{ position: 'relative', marginBottom: '32px', overflow: 'hidden' }}>
        <div style={{
          display: 'flex',
          animation: 'marquee 40s linear infinite',
          width: 'max-content',
        }}>
          {doubled.map((tech, i) => (
            <div key={i} style={{
              flexShrink: 0,
              padding: '24px 48px',
              margin: '0 16px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              letterSpacing: '0.15em',
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap',
            }}>
              {tech}
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Track 2 — reverse */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{
          display: 'flex',
          animation: 'marquee 50s linear infinite reverse',
          width: 'max-content',
        }}>
          {[...doubled].reverse().map((tech, i) => (
            <div key={i} style={{
              flexShrink: 0,
              padding: '24px 48px',
              margin: '0 16px',
              background: 'rgba(0,163,255,0.05)',
              border: '1px solid var(--primary-glow)',
              borderRadius: 'var(--radius-md)',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              letterSpacing: '0.15em',
              color: 'var(--primary)',
              whiteSpace: 'nowrap',
            }}>
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
