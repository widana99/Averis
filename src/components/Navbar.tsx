import React, { useState } from 'react';
import { Compass, Bookmark, BookOpen, ShieldCheck, User, Scale, Menu, X, ChevronRight, PhoneCall } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openAuthModal: () => void;
  savedRunsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  openAuthModal,
  savedRunsCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'hub', label: 'Simulator Hub' },
    { id: 'compare', label: 'Canvas' },
    { id: 'articles', label: 'Riset' },
    { id: 'methodology', label: 'Metodologi' },
    { id: 'dashboard', label: 'Tersimpan', badge: savedRunsCount }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: '#0b1329',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '76px'
          }}
        >
          {/* Brand Logo DEWATT Reference Style */}
          <div
            onClick={() => handleNavClick('home')}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.8rem' }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                backgroundColor: 'var(--accent-gold)',
                color: '#0b1329',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '1.35rem',
                fontFamily: 'var(--font-heading)',
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.35)'
              }}
            >
              A
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '1.3rem',
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  lineHeight: 1
                }}
              >
                AVERIS<span style={{ color: 'var(--accent-gold)' }}>.</span>
              </div>
              <div
                style={{
                  fontSize: '0.65rem',
                  color: 'var(--accent-gold)',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginTop: '3px'
                }}
              >
                Decision Lab
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
            className="desktop-nav-only"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    padding: '0.5rem 0.95rem',
                    borderRadius: 'var(--radius-pill)',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    color: isActive ? 'var(--accent-gold)' : '#cbd5e1',
                    backgroundColor: isActive ? 'rgba(245, 158, 11, 0.12)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className="mono"
                      style={{
                        backgroundColor: 'var(--accent-gold)',
                        color: '#0b1329',
                        fontSize: '0.68rem',
                        borderRadius: '999px',
                        padding: '0.05rem 0.45rem',
                        fontWeight: 800
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Phone / Contact Pill CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              className="desktop-nav-only"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                color: '#ffffff',
                fontSize: '0.85rem'
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-gold)',
                  color: '#0b1329',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(245, 158, 11, 0.3)'
                }}
              >
                <PhoneCall size={16} />
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: '0.68rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Layanan BPS & BI
                </div>
                <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '0.9rem' }}>
                  0761-8523-398
                </div>
              </div>
            </div>

            <button
              onClick={openAuthModal}
              className="btn-gold desktop-nav-only"
              style={{
                padding: '0.55rem 1.1rem',
                fontSize: '0.85rem'
              }}
            >
              <User size={15} />
              <span>Masuk Akun</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-toggle"
              aria-label="Toggle Navigation Menu"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                transition: 'all 0.2s ease'
              }}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 40,
            backgroundColor: 'rgba(11, 19, 41, 0.95)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            padding: '6rem 1.5rem 2rem 1.5rem',
            animation: 'fadeIn 0.25s ease forwards'
          }}
        >
          <div
            style={{
              backgroundColor: '#111c38',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 'var(--radius-xl)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}
          >
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--accent-gold)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
                paddingLeft: '0.5rem'
              }}
            >
              Menu Navigasi
            </div>

            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: isActive ? '#0b1329' : '#ffffff',
                    backgroundColor: isActive ? 'var(--accent-gold)' : 'rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{item.label}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span
                        className="mono"
                        style={{
                          backgroundColor: isActive ? '#0b1329' : 'var(--accent-gold)',
                          color: isActive ? '#ffffff' : '#0b1329',
                          fontSize: '0.75rem',
                          borderRadius: '999px',
                          padding: '0.1rem 0.5rem',
                          fontWeight: 800
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight size={16} opacity={0.6} />
                  </div>
                </button>
              );
            })}

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '0.75rem', paddingTop: '1rem' }}>
              <button
                onClick={() => {
                  openAuthModal();
                  setMobileMenuOpen(false);
                }}
                className="btn-gold"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <User size={18} />
                <span>Masuk Akun</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSS Rules for Desktop vs Mobile Display */}
      <style>{`
        @media (max-width: 960px) {
          .desktop-nav-only {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: flex !important;
          }
        }
        @media (min-width: 961px) {
          .mobile-menu-toggle {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};
