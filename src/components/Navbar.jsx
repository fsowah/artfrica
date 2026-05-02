import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['COLLECTIONS', 'TECHNOLOGY', 'PROCESS'];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: scrolled ? '80px' : '110px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 var(--side-pad)',
        zIndex: 1000,
        transition: 'all 500ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        background: scrolled ? 'rgba(0,0,0,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(30px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
      }}>
        {/* Brand / Logo */}
        <a href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}>
          <img
            src="/src/assets/logo.png"
            alt="Artfrica Studios"
            style={{
              height: scrolled ? '64px' : '90px',
              transition: 'all 500ms cubic-bezier(0.2, 0.8, 0.2, 1)',
              objectFit: 'contain'
            }}
          />
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            opacity: scrolled ? 1 : 0.8
          }}>
            <span style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '20px',
              color: '#fff',
              lineHeight: 1,
              letterSpacing: '0.02em'
            }}>Artfrica</span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '9px',
              color: 'var(--primary)',
              letterSpacing: '0.3em',
              marginTop: '4px',
              textTransform: 'uppercase'
            }}>Studios</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '48px',
        }} className="desktop-nav">
          <div style={{ display: 'flex', gap: '32px' }} className="hide-tablet">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 400,
                  letterSpacing: '0.2em',
                  color: '#fff',
                  transition: 'all 300ms ease',
                  opacity: scrolled ? 1 : 0.6,
                }}
                onMouseEnter={(e) => { e.target.style.color = 'var(--primary)'; e.target.style.opacity = 1; }}
                onMouseLeave={(e) => { e.target.style.color = '#fff'; e.target.style.opacity = scrolled ? 1 : 0.6; }}
              >
                {item}
              </a>
            ))}
          </div>

          <a href="#connect" style={{ textDecoration: 'none' }}>
            <button style={{
              background: 'var(--primary)',
              color: '#fff',
              border: 'none',
              padding: '12px 28px',
              borderRadius: 'var(--radius-full)',
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              cursor: 'pointer',
              boxShadow: '0 4px 20px var(--primary-soft)',
              transition: 'all 0.3s ease'
            }}>
              CONNECT
            </button>
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '8px',
            }}
            className="show-tablet"
          >
            <div style={{ width: '28px', height: '1px', background: 'currentColor', marginBottom: '8px', transition: '0.3s', transform: mobileMenuOpen ? 'rotate(45deg) translate(6px, 6px)' : 'none' }} />
            <div style={{ width: '28px', height: '1px', background: 'currentColor', opacity: mobileMenuOpen ? 0 : 1, transition: '0.3s' }} />
            <div style={{ width: '28px', height: '1px', background: 'currentColor', marginTop: '8px', transition: '0.3s', transform: mobileMenuOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.98)',
        backdropFilter: 'blur(30px)',
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '40px',
        transition: 'all 600ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        opacity: mobileMenuOpen ? 1 : 0,
        pointerEvents: mobileMenuOpen ? 'all' : 'none',
        transform: mobileMenuOpen ? 'translateY(0) scale(1)' : 'translateY(-20px) scale(1.1)',
      }}>
        {navLinks.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setMobileMenuOpen(false)}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '48px',
              fontWeight: 400,
              color: '#fff',
              letterSpacing: '-0.02em',
            }}
          >
            {item}
          </a>
        ))}
        <a
          href="#connect"
          onClick={() => setMobileMenuOpen(false)}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '48px',
            fontWeight: 400,
            color: 'var(--primary)',
            letterSpacing: '-0.02em',
          }}
        >
          CONNECT
        </a>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hide-tablet { display: none !important; }
          .show-tablet { display: block !important; }
        }
      `}</style>
    </>
  );
}
