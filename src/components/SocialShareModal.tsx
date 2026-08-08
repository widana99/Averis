import React, { useState } from 'react';
import { X, Share2, Copy, Check, Download, MessageSquare, Sparkles, Shield, Compass } from 'lucide-react';

export interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  simulatorTitle: string;
  recommendation: string;
  bottomLineText: string;
  metricsSummary: Array<{ label: string; value: string }>;
  primaryRisk?: string;
}

export const SocialShareModal: React.FC<SocialShareModalProps> = ({
  isOpen,
  onClose,
  simulatorTitle,
  recommendation,
  bottomLineText,
  metricsSummary,
  primaryRisk
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedWA, setCopiedWA] = useState(false);
  const [cardFormat, setCardFormat] = useState<'STORY' | 'POST'>('POST');

  if (!isOpen) return null;

  const formattedWhatsAppText = 
    `💡 *ANALISIS KEPUTUSAN AVERIS DECISION LAB*\n` +
    `*Topik*: ${simulatorTitle}\n` +
    `*Hasil Recomendasi*: *${recommendation}*\n\n` +
    `📌 *Bottom Line*: "${bottomLineText}"\n\n` +
    `📊 *Metrik Kunci*:\n` +
    metricsSummary.slice(0, 3).map(m => `• ${m.label}: ${m.value}`).join('\n') +
    (primaryRisk ? `\n\n⚠️ *Risiko Utama*: ${primaryRisk}` : '') +
    `\n\n_Cobalah simulasi keputusan finansial Anda secara gratis di Averis_: ${window.location.origin}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyWhatsApp = () => {
    navigator.clipboard.writeText(formattedWhatsAppText);
    setCopiedWA(true);
    setTimeout(() => setCopiedWA(false), 2500);
  };

  const handleOpenWhatsAppDirect = () => {
    const encodedText = encodeURIComponent(formattedWhatsAppText);
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`, '_blank');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1.5rem'
    }}>
      <div className="animate-fade-in" style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl)',
        width: '100%',
        maxWidth: '680px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: 'var(--shadow-xl)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              backgroundColor: 'var(--accent-indigo-subtle)',
              color: 'var(--accent-indigo)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Share2 size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>
                Bagikan Hasil Simulasi
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                Kartu visual estetik & format teks siap kirim ke media sosial / WhatsApp.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-light)',
              padding: '0.4rem',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Format Selector Bar */}
        <div style={{ padding: '1rem 1.5rem 0.5rem', display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => setCardFormat('POST')}
            className={`btn ${cardFormat === 'POST' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}
          >
            Format Feed / Card (16:9)
          </button>
          <button
            onClick={() => setCardFormat('STORY')}
            className={`btn ${cardFormat === 'STORY' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}
          >
            Format Instagram Story (9:16)
          </button>
        </div>

        {/* VISUAL SHARE CARD PREVIEW CONTAINER */}
        <div style={{ padding: '1rem 1.5rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: cardFormat === 'STORY' ? '2.5rem 1.75rem' : '1.75rem',
            color: '#ffffff',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Background Glow Elements */}
            <div style={{
              position: 'absolute',
              top: '-40px',
              right: '-40px',
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, rgba(0,0,0,0) 70%)'
            }} />

            {/* Brand Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  backgroundColor: '#6366f1',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.8rem'
                }}>
                  A
                </div>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, letterSpacing: '0.05em', color: '#f8fafc' }}>
                  AVERIS <span style={{ fontSize: '0.7rem', color: '#818cf8', fontWeight: 600 }}>DECISION LAB</span>
                </span>
              </div>

              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                padding: '0.25rem 0.65rem',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                letterSpacing: '0.04em'
              }}>
                SIMULASI BERBASIS DATA
              </span>
            </div>

            {/* Title & Badge */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', fontWeight: 600, marginBottom: '0.2rem' }}>
                {simulatorTitle}
              </div>
              <div style={{
                display: 'inline-block',
                backgroundColor: '#10b981',
                color: '#ffffff',
                fontSize: '0.85rem',
                fontWeight: 800,
                padding: '0.3rem 0.85rem',
                borderRadius: '6px',
                marginBottom: '0.75rem',
                letterSpacing: '0.02em'
              }}>
                {recommendation}
              </div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.4, color: '#f8fafc', margin: 0 }}>
                "{bottomLineText}"
              </h4>
            </div>

            {/* Metrics Highlights */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '0.75rem',
              backgroundColor: 'rgba(255, 255, 255, 0.07)',
              padding: '0.85rem',
              borderRadius: 'var(--radius-lg)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              marginBottom: '1.25rem'
            }}>
              {metricsSummary.slice(0, 3).map((m, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{m.label}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#38bdf8' }}>{m.value}</div>
                </div>
              ))}
            </div>

            {/* Footer Watermark */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#64748b', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '0.75rem' }}>
              <span>Dihitung independen via Averis Engine</span>
              <span className="mono">averis-lab.id</span>
            </div>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderTop: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-primary)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={handleOpenWhatsAppDirect}
              className="btn btn-primary"
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', backgroundColor: '#25D366', borderColor: '#25D366', color: '#ffffff' }}
            >
              <MessageSquare size={18} />
              <span>Kirim Teks ke WhatsApp</span>
            </button>

            <button
              onClick={handleCopyWhatsApp}
              className="btn btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              {copiedWA ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
              <span>{copiedWA ? 'Teks Tersalin!' : 'Salin Teks WA'}</span>
            </button>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={handleCopyLink}
              className="btn btn-secondary"
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
            >
              {copiedLink ? <Check size={16} color="var(--accent-emerald)" /> : <Share2 size={16} />}
              <span>{copiedLink ? 'Link Halaman Tersalin!' : 'Salin Link Halaman'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="btn btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Download size={16} />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
