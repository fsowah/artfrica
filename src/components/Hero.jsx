import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animations
      gsap.from('.hero-content > *', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.5
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--section-pad)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        zIndex: 2,
      }}
    >
      <div className="hero-content" style={{ position: 'relative', zIndex: 10, maxWidth: '1000px' }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(10px, 2vw, 12px)',
          letterSpacing: '0.6em',
          color: 'var(--primary)',
          marginBottom: '24px',
          textTransform: 'uppercase',
          opacity: 0.8
        }}>
          STUDIOS
        </div>

        <h1 style={{
          fontSize: 'clamp(80px, 18vw, 240px)',
          lineHeight: 0.8,
          marginBottom: '48px',
          textTransform: 'uppercase',
          color: '#fff',
          fontFamily: 'var(--font-serif)',
          fontWeight: 400,
        }}>
          ARTFRICA
        </h1>

        <div style={{
          width: '60px',
          height: '2px',
          background: 'var(--primary)',
          margin: '0 auto 48px'
        }} />

        <p style={{
          fontSize: 'clamp(16px, 3vw, 20px)',
          color: 'var(--text-muted)',
          maxWidth: '650px',
          margin: '0 auto 64px',
          lineHeight: 1.6,
          fontWeight: 300,
        }}>
          Learn more about this fascinating miracle that we call our home, Planet Earth.
          Creative engineering and course enrollment starts today. Don't miss out!
        </p>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            background: '#fff',
            color: '#000',
            padding: '20px 56px',
            borderRadius: 'var(--radius-full)',
            fontSize: '14px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 10px 40px rgba(255,255,255,0.2)',
            transition: 'all 0.3s ease',
          }}>
            GET STARTED
          </button>
        </div>
      </div>

      {/* Global Scroll Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '60px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        opacity: 0.4,
      }}>
        <div style={{
          width: '28px',
          height: '28px',
          border: '1px solid #fff',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'float 2s ease-in-out infinite'
        }}>
          <div style={{ width: '1px', height: '8px', background: '#fff' }} />
        </div>
      </div>
    </section>
  );
}
