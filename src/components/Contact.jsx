import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' });
  const sectionRef = useRef(null);
  const terminalRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(terminalRef.current,
      { opacity: 0, scale: 0.98, y: 40 },
      {
        opacity: 1, scale: 1, y: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section id="connect" ref={sectionRef} className="section" style={{ background: 'var(--bg)', position: 'relative' }}>
      {/* Background Accent */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '80%',
        height: '80%',
        background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)',
        filter: 'blur(120px)',
        opacity: 0.1,
        zIndex: 0,
      }} />

      <div style={{
        position: 'relative',
        zIndex: 1,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '64px',
        alignItems: 'start',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '1px', background: 'var(--primary)' }} />
            <span className="label-caps">MISSION CONTROL</span>
          </div>
          <h2 style={{ fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 1, marginBottom: '32px' }}>
            Partner in the <span style={{ color: 'var(--primary-alt)' }}>evolution</span>
          </h2>
          <p style={{ fontSize: '18px', marginBottom: '48px' }}>
            We are selective with our partnerships. If your vision demands technical 
            supremacy, initiate a transmission — our team will respond within one operational cycle.
          </p>

          <div className="glass-primary" style={{ padding: '32px', borderRadius: 'var(--radius-lg)' }}>
            <div className="label-caps" style={{ marginBottom: '24px', opacity: 0.6 }}>SYSTEM STATUS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="status-dot" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>ACCEPTING PROJECTS</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="status-dot amber" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>RESPONSE TIME: &lt;24HR</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="status-dot olive" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>CAPACITY: 3 SLOTS OPEN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Terminal Form */}
        <div ref={terminalRef} className="glass" style={{
          borderRadius: '12px',
          overflow: 'hidden',
          border: '1px solid var(--border)',
          boxShadow: '0 32px 64px rgba(0,0,0,0.5)',
        }}>
          {/* Header */}
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            borderBottom: '1px solid var(--border)',
          }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
            <div style={{ marginLeft: '12px', fontFamily: 'var(--font-mono)', fontSize: '10px', opacity: 0.5 }}>TRANSMIT_DATA_V2.sh</div>
          </div>

          {/* Body */}
          <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="label-caps" style={{ fontSize: '10px', color: 'var(--primary)' }}>&gt; IDENTITY</label>
              <input 
                type="text" 
                placeholder="Your codename"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border)',
                  padding: '16px',
                  borderRadius: '4px',
                  color: '#fff',
                  fontFamily: 'var(--font-mono)',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="label-caps" style={{ fontSize: '10px', color: 'var(--primary)' }}>&gt; EMAIL</label>
              <input 
                type="email" 
                placeholder="secure@channel.io"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border)',
                  padding: '16px',
                  borderRadius: '4px',
                  color: '#fff',
                  fontFamily: 'var(--font-mono)',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="label-caps" style={{ fontSize: '10px', color: 'var(--primary)' }}>&gt; PROJECT_TYPE</label>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                {['GEN_ART', 'WEB3', 'PLATFORM', 'OTHER'].map(type => (
                  <button key={type} style={{
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    color: 'var(--text-faint)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => { e.target.style.borderColor = 'var(--primary-alt)'; e.target.style.color = '#fff'; }}
                  onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-faint)'; }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="label-caps" style={{ fontSize: '10px', color: 'var(--primary)' }}>&gt; MESSAGE</label>
              <textarea 
                rows="4"
                placeholder="Describe your mission parameters..."
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border)',
                  padding: '16px',
                  borderRadius: '4px',
                  color: '#fff',
                  fontFamily: 'var(--font-mono)',
                  outline: 'none',
                  resize: 'none',
                }}
              />
            </div>

            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', height: '60px' }}>
              TRANSMIT <span style={{ marginLeft: '12px' }}>⚡</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
