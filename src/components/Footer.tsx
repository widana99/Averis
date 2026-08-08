import React from 'react';
import { Shield, Cpu, ExternalLink, Activity } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer
      style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid var(--border-subtle)',
        padding: '4rem 0 2.5rem',
        marginTop: '6rem'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '3rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--accent-indigo)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  fontFamily: 'var(--font-heading)'
                }}
              >
                A
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem' }}>
                Averis
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
              Independent static-first decision lab yang menyajikan simulasi data transparan dan interpretasi psikologis terstruktur untuk membantu kalkulasi keputusan hidup Anda.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0.75rem', borderRadius: '9999px', backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0', fontSize: '0.75rem', fontWeight: 600 }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#059669', display: 'inline-block', boxShadow: '0 0 0 2px rgba(5, 150, 105, 0.2)' }} />
              <span style={{ color: 'var(--text-main)' }}>BPS & BI Data Models Active</span>
            </div>
          </div>

          {/* Navigasi Simulator */}
          <div>
            <h4
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1.25rem',
                color: 'var(--text-main)'
              }}
            >
              Simulator Inti
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              <li>
                <button onClick={() => setActiveTab('simulator-kpr-vs-sewa')} style={{ textAlign: 'left', cursor: 'pointer', transition: 'color 0.2s' }} className="footer-link">
                  KPR vs Sewa 10 Tahun
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('simulator-resign-vs-kerja')} style={{ textAlign: 'left', cursor: 'pointer', transition: 'color 0.2s' }} className="footer-link">
                  Resign vs Lanjut Kerja
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('simulator-s2-vs-kerja')} style={{ textAlign: 'left', cursor: 'pointer', transition: 'color 0.2s' }} className="footer-link">
                  S2 vs Kerja Dulu
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('simulator-pindah-kota')} style={{ textAlign: 'left', cursor: 'pointer', transition: 'color 0.2s' }} className="footer-link">
                  Pindah Kota demi Gaji (PPP)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('simulator-freelance-vs-fulltime')} style={{ textAlign: 'left', cursor: 'pointer', transition: 'color 0.2s' }} className="footer-link">
                  Freelance vs Full-Time
                </button>
              </li>
            </ul>
          </div>

          {/* Transparansi & Data */}
          <div>
            <h4
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1.25rem',
                color: 'var(--text-main)'
              }}
            >
              Transparansi & Independensi
            </h4>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <Shield size={16} color="var(--accent-indigo)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>Bebas iklan, sponsorship produk bank, atau komisi referral sales properti.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <Cpu size={16} color="var(--accent-indigo)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>Static calculation engine berjalan lokal di perambah Anda demi kerahasiaan data finansial.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '2rem',
            fontSize: '0.825rem',
            color: 'var(--text-light)'
          }}
        >
          <div>
            © 2026 Averis Decision Research Lab. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button onClick={() => setActiveTab('methodology')} style={{ color: 'var(--text-light)', cursor: 'pointer' }}>
              Dokumentasi Metodologi
            </button>
            <span style={{ color: 'var(--border-strong)' }}>•</span>
            <button onClick={() => setActiveTab('articles')} style={{ color: 'var(--text-light)', cursor: 'pointer' }}>
              Publikasi Riset
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .footer-link:hover {
          color: var(--accent-indigo) !important;
          font-weight: 600;
        }
      `}</style>
    </footer>
  );
};
