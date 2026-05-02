export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: 'var(--section-pad)',
      paddingTop: '120px',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--bg)'
    }}>
      <div style={{
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
      }}>
        {/* Main grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '80px',
          marginBottom: '100px',
        }}>
          {/* Brand col */}
          <div style={{ maxWidth: '360px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
              <img 
                src="/src/assets/logo.png" 
                alt="Artfrica Studios" 
                style={{ height: '100px', objectFit: 'contain' }} 
              />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ 
                  fontFamily: 'var(--font-serif)', 
                  fontSize: '24px', 
                  color: '#fff', 
                  lineHeight: 1
                }}>Artfrica</span>
                <span style={{ 
                  fontFamily: 'var(--font-mono)', 
                  fontSize: '10px', 
                  color: 'var(--primary)', 
                  letterSpacing: '0.3em',
                  marginTop: '6px'
                }}>STUDIOS</span>
              </div>
            </div>
            <p style={{
              fontSize: '15px',
              lineHeight: 1.8,
              color: 'var(--text-muted)',
              marginBottom: '40px',
              fontWeight: 300
            }}>
              A premium digital atelier where technical supremacy meets 
              avant-garde innovation. We craft high-performance digital 
              experiences for the next generation of creators.
            </p>
          </div>

          {/* Navigation col */}
          <div>
            <div style={{ 
              fontFamily: 'var(--font-mono)', 
              fontSize: '12px', 
              color: 'var(--primary)', 
              letterSpacing: '0.2em',
              marginBottom: '32px'
            }}>NAVIGATION</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {['COLLECTIONS', 'TECHNOLOGY', 'PROCESS'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '18px',
                    color: 'var(--text)',
                    transition: 'all 0.3s ease',
                    display: 'block',
                  }}
                  onMouseEnter={(e) => { e.target.style.color = 'var(--primary)'; e.target.style.transform = 'translateX(8px)'; }}
                  onMouseLeave={(e) => { e.target.style.color = 'var(--text)'; e.target.style.transform = 'translateX(0)'; }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Status col */}
          <div>
            <div style={{ 
              fontFamily: 'var(--font-mono)', 
              fontSize: '12px', 
              color: 'var(--primary)', 
              letterSpacing: '0.2em',
              marginBottom: '32px'
            }}>SYSTEM_STATUS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { label: 'GLOBAL_SERVERS_NOMINAL', status: '#00ffaa' },
                { label: 'CORE_LATENCY: 12.4MS', status: '#00ffaa' },
                { label: 'ACTIVE_PROJECTS: 03', status: '#ff8a00' },
                { label: 'UPLINK_STABLE', status: '#00a3ff' },
              ].map(({ label, status }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ 
                    width: '6px', 
                    height: '6px', 
                    borderRadius: '50%', 
                    background: status,
                    boxShadow: `0 0 10px ${status}`
                  }} />
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--text-faint)',
                    letterSpacing: '0.1em',
                  }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal bar */}
        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
          color: 'var(--text-faint)',
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
          letterSpacing: '0.1em'
        }}>
          <div>© {year} ARTFRICA STUDIOS. L_NODE: 0x8FA2</div>
          <div style={{ display: 'flex', gap: '32px' }}>
            <a href="#" style={{ transition: 'color 0.3s' }} onMouseEnter={e => e.target.style.color='#fff'} onMouseLeave={e => e.target.style.color='inherit'}>PRIVACY_PROTOCOL</a>
            <a href="#" style={{ transition: 'color 0.3s' }} onMouseEnter={e => e.target.style.color='#fff'} onMouseLeave={e => e.target.style.color='inherit'}>TERMS_OF_SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
