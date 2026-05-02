import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Mission Briefing',
    desc: 'Discovery and architecture mapping. We define the mission parameters and orbital path before propulsion.',
    tags: ['STRATEGY', 'ANALYSIS', 'BLUEPRINT'],
  },
  {
    num: '02',
    title: 'Prototype Orbit',
    desc: 'Rapid prototyping and rapid deployment. We get a living system into orbit within 48 hours for real-world testing.',
    tags: ['ITERATION', 'STAGING', 'VELOCITY'],
  },
  {
    num: '03',
    title: 'Core Engine Build',
    desc: 'High-performance engineering. We optimize for latency and scale, ensuring the system can withstand the digital void.',
    tags: ['OPTIMIZATION', 'SECURITY', 'QA'],
  },
  {
    num: '04',
    title: 'Deep Space Deployment',
    desc: 'Launch and continuous monitoring. Our ops team ensures 24/7 uptime and systemic evolution post-launch.',
    tags: ['MONITORING', 'SCALING', 'EVOLUTION'],
  },
];

export default function Services() {
  const containerRef = useRef(null);

  return (
    <section 
      id="connect" 
      ref={containerRef} 
      className="section"
      style={{ background: 'transparent' }}
    >
      <div style={{ maxWidth: '800px', marginBottom: '100px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--primary)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--primary)', letterSpacing: '0.2em' }}>MISSION_PROCESS</span>
        </div>
        <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', marginBottom: '32px' }}>
          Navigating the <span className="serif" style={{ color: 'var(--secondary)' }}>Unknown</span> with Certainty.
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
        {steps.map((step, i) => (
          <div 
            key={step.num}
            style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr',
              gap: '40px',
              padding: '40px 0',
              borderTop: '1px solid var(--border)',
              transition: 'all 0.3s ease',
            }}
          >
            <div style={{ 
              fontFamily: 'var(--font-serif)', 
              fontSize: '48px', 
              color: 'var(--primary)', 
              opacity: 0.3,
              lineHeight: 1
            }}>{step.num}</div>
            
            <div style={{ maxWidth: '700px' }}>
              <h3 style={{ 
                fontFamily: 'var(--font-serif)', 
                fontSize: '28px', 
                color: '#fff', 
                marginBottom: '16px',
                fontWeight: 400
              }}>{step.title}</h3>
              <p style={{ 
                fontSize: '16px', 
                color: 'var(--text-muted)', 
                lineHeight: 1.7, 
                marginBottom: '24px',
                fontWeight: 300
              }}>{step.desc}</p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {step.tags.map(tag => (
                  <span key={tag} style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--primary)',
                    letterSpacing: '0.1em',
                    padding: '4px 12px',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)'
                  }}>#{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
