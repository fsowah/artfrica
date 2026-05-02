import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ProjectDetail({ project, onClose }) {
  const panelRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (project) {
      // Slide in animation
      const tl = gsap.timeline();
      tl.to(panelRef.current, {
        x: 0,
        duration: 0.8,
        ease: 'power4.out',
      });
      tl.fromTo(contentRef.current, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.3'
      );
    }
  }, [project]);

  const handleClose = () => {
    gsap.to(panelRef.current, {
      x: '100%',
      duration: 0.6,
      ease: 'power4.in',
      onComplete: onClose
    });
  };

  if (!project) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        display: 'flex',
        justifyContent: 'flex-end',
        pointerEvents: 'none',
      }}
    >
      {/* Backdrop */}
      <div 
        onClick={handleClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(10px)',
          pointerEvents: 'all',
          opacity: 1,
        }} 
      />

      {/* Detail Panel */}
      <div 
        ref={panelRef}
        style={{
          position: 'relative',
          width: 'min(100%, 600px)', // Full width on mobile, max 600px on desktop
          height: '100%',
          background: 'var(--bg)',
          borderLeft: '1px solid var(--border)',
          padding: 'clamp(60px, 10vw, 80px) clamp(24px, 8vw, 48px)',
          transform: 'translateX(100%)',
          pointerEvents: 'all',
          overflowY: 'auto',
          boxShadow: '-40px 0 80px rgba(0,0,0,0.8)',
        }}
      >
        {/* Close Button */}
        <button 
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '32px',
            right: '32px',
            background: 'transparent',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '24px',
            opacity: 0.5,
            transition: 'opacity 0.3s'
          }}
          onMouseEnter={e => e.target.style.opacity = 1}
          onMouseLeave={e => e.target.style.opacity = 0.5}
        >
          ✕
        </button>

        <div ref={contentRef}>
          <div style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '11px', 
            color: 'var(--primary)', 
            letterSpacing: '0.2em',
            marginBottom: '24px' 
          }}>
            {project.category} / PROJ_ID: {project.id.toString().padStart(4, '0')}
          </div>

          <h2 style={{ 
            fontFamily: 'var(--font-serif)', 
            fontSize: 'clamp(32px, 4vw, 56px)', 
            lineHeight: 1.1,
            marginBottom: '40px' 
          }}>
            {project.title}
          </h2>

          <div style={{
            width: '100%',
            aspectRatio: '16/9',
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '48px',
            border: '1px solid var(--border)'
          }}>
            <img 
              src={project.img} 
              alt={project.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>

          <p style={{ 
            fontSize: '17px', 
            lineHeight: 1.8, 
            color: 'var(--text-muted)', 
            marginBottom: '64px',
            fontWeight: 300 
          }}>
            This project represents a critical milestone in our orbital expansion strategy. 
            Leveraging state-of-the-art telemetry and neural interfaces, we have engineered 
            a system that transcends traditional digital boundaries. 
            Experience the future of inter-stellar connectivity.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <a 
              href={project.siteUrl || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              VISIT LIVE SITE <span style={{ marginLeft: '12px' }}>↗</span>
            </a>
            
            <a 
              href={project.githubUrl || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                width: '100%',
                height: '56px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-full)',
                color: '#fff',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.2em',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.05)'; e.target.style.borderColor = '#fff'; }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.borderColor = 'var(--border)'; }}
            >
              VIEW SOURCE CODE <span style={{ marginLeft: '12px' }}>GITHUB</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
