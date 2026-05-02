import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectDetail from './ProjectDetail';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { 
    id: 1, 
    title: "LUNAR EXPEDITION", 
    category: "EXPLORATION", 
    img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800",
    siteUrl: "https://artfrica.com",
    githubUrl: "https://github.com/artfrica"
  },
  { 
    id: 2, 
    title: "SOLAR GATEWAY", 
    category: "INFRASTRUCTURE", 
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800",
    siteUrl: "https://artfrica.com",
    githubUrl: "https://github.com/artfrica"
  },
  { 
    id: 3, 
    title: "VOID STATION", 
    category: "DEFENSE", 
    img: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=800",
    siteUrl: "https://artfrica.com",
    githubUrl: "https://github.com/artfrica"
  },
  { 
    id: 4, 
    title: "NEBULA CORE", 
    category: "ENERGY", 
    img: "https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=800",
    siteUrl: "https://artfrica.com",
    githubUrl: "https://github.com/artfrica"
  },
  { 
    id: 5, 
    title: "STELAR BRIDGE", 
    category: "TRANSIT", 
    img: "https://images.unsplash.com/photo-1506318137071-a8e063b49ec2?auto=format&fit=crop&w=800",
    siteUrl: "https://artfrica.com",
    githubUrl: "https://github.com/artfrica"
  },
];

export default function ProjectShowcase() {
  const containerRef = useRef(null);
  const orbitRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)"
    }, (context) => {
      const { isMobile } = context.conditions;

      if (!isMobile) {
        // DESKTOP: Orbital Rotation
        const ctx = gsap.context(() => {
          gsap.to(orbitRef.current, {
            rotate: 360,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1,
            }
          });

          const cards = orbitRef.current.querySelectorAll('.orbit-card');
          cards.forEach((card) => {
            gsap.to(card, {
              rotate: -360,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1,
              }
            });
          });
        });
        return () => ctx.revert();
      } else {
        // MOBILE: Stark 3D Card Stack
        const ctx = gsap.context(() => {
          const cards = orbitRef.current.querySelectorAll('.orbit-card');
          cards.forEach((card, i) => {
            // Initial state: stacked and deep in 3D space
            gsap.set(card, { 
              x: 0, 
              y: 0, 
              rotate: 0, 
              transform: 'rotateX(20deg) translateZ(-100px)', 
              opacity: 0 
            });

            // Scroll animation: emerge from stack
            gsap.to(card, {
              opacity: 1,
              transform: 'rotateX(0deg) translateZ(0px)',
              y: -50, // Slight upward movement
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 40%',
                scrub: 1,
              }
            });

            // Parallax image
            const img = card.querySelector('img');
            gsap.to(img, {
              y: 30,
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
              }
            });
          });
        });
        return () => ctx.revert();
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section 
      id="technology"
      ref={containerRef}
      style={{
        height: 'auto',
        minHeight: '100vh',
        position: 'relative',
        background: 'transparent',
        zIndex: 10,
        padding: '100px 0'
      }}
    >
      <div style={{
        position: 'relative',
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: '0 var(--side-pad)',
      }}>
        {/* Mobile Heading */}
        <div className="show-tablet" style={{ marginBottom: '64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '1px', background: 'var(--primary)' }} />
            <span className="label-caps">PROJECT_ARCHIVE</span>
          </div>
          <h2 style={{ fontSize: 'clamp(32px, 8vw, 48px)', fontFamily: 'var(--font-serif)', color: '#fff' }}>
            The <span style={{ color: 'var(--primary)' }}>Archive</span>
          </h2>
        </div>

        {/* Dynamic Container */}
        <div 
          ref={orbitRef}
          className="dynamic-project-container"
        >
          {projects.map((project, i) => {
            const angle = (i / projects.length) * (Math.PI * 2);
            const radius = 'clamp(180px, 20vw, 350px)';
            
            return (
              <div 
                key={project.id}
                className="orbit-card stark-card"
                onClick={() => setSelectedProject(project)}
                style={{
                  '--angle': `${angle}rad`,
                  '--radius': radius,
                }}
              >
                <div className="card-inner">
                  <img src={project.img} alt={project.title} />
                  <div className="card-content">
                    <div className="card-category">{project.category}</div>
                    <div className="card-title">{project.title}</div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Desktop Central Hub */}
          <div className="desktop-hub">
            <h2 style={{ fontSize: '40px', fontFamily: 'var(--font-serif)', color: '#fff', lineHeight: 1.1 }}>
              PROJECT<br/><span style={{ color: 'var(--primary)' }}>ORBIT</span>
            </h2>
            <div className="label-caps" style={{ marginTop: '12px', opacity: 0.4, fontSize: '9px' }}>SCROLL_DATA</div>
          </div>
        </div>
      </div>

      <ProjectDetail 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      <style>{`
        .dynamic-project-container {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 60px;
          align-items: center;
          perspective: 1500px;
        }

        .stark-card {
          width: 100%;
          max-width: 500px;
          aspect-ratio: 16/10;
          cursor: pointer;
          transform-style: preserve-3d;
        }

        .card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          background: var(--surface-mid);
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.2, 1, 0.3, 1);
          box-shadow: 0 30px 60px rgba(0,0,0,0.5);
        }

        .stark-card:hover .card-inner {
          border-color: var(--primary);
          box-shadow: 0 40px 80px rgba(0, 163, 255, 0.2);
          transform: translateY(-10px) rotateX(5deg);
        }

        .card-inner img {
          width: 100%;
          height: 120%;
          object-fit: cover;
          opacity: 0.6;
          margin-top: -10%;
          transition: transform 0.6s ease;
        }

        .card-content {
          position: absolute;
          inset: 0;
          padding: 32px;
          background: linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }

        .card-category {
          font-size: 10px;
          font-family: var(--font-mono);
          color: var(--primary);
          margin-bottom: 8px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .card-title {
          font-size: 24px;
          font-weight: 600;
          color: #fff;
          font-family: var(--font-serif);
        }

        .desktop-hub { display: none; }
        .show-tablet { display: block; }

        @media (min-width: 769px) {
          #technology { height: 400vh !important; padding: 0 !important; }
          .show-tablet { display: none; }
          
          .dynamic-project-container {
            position: sticky !important;
            top: 0;
            height: 100vh;
            width: 100%;
            display: flex !important;
            align-items: center;
            justify-content: center;
            overflow: hidden;
          }

          .stark-card {
            position: absolute !important;
            width: clamp(160px, 15vw, 240px) !important;
            aspect-ratio: 3/4 !important;
            left: 50% !important;
            top: 50% !important;
            transform: rotate(var(--angle)) translate(var(--radius)) !important;
            margin: -120px 0 0 -120px !important;
          }

          .desktop-hub {
            display: block;
            text-align: center;
            z-index: 5;
            pointer-events: none;
          }
        }
      `}</style>
    </section>
  );
}
