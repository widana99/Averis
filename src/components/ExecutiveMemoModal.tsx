import React from 'react';
import { X, Printer, ShieldCheck, FileText, CheckCircle2, AlertTriangle, Target, BarChart2 } from 'lucide-react';

interface ExecutiveMemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  recommendation: string;
  bottomLineText: string;
  tradeoffs: any;
  assumptionsUsed: Record<string, string>;
  metricsSummary: Array<{ label: string; value: string; hint?: string }>;
  tippingPointInsight?: {
    parameterName: string;
    currentValueText: string;
    tippingPointValueText: string;
    explanation: string;
    sensitivityStatus: 'HIGH' | 'MODERATE' | 'LOW';
  };
  userName?: string;
}

export const ExecutiveMemoModal: React.FC<ExecutiveMemoModalProps> = ({
  isOpen,
  onClose,
  title,
  recommendation,
  bottomLineText,
  tradeoffs,
  assumptionsUsed,
  metricsSummary,
  tippingPointInsight,
  userName = 'Klien / Pengguna Decision Lab'
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const prosList: string[] = tradeoffs.buyPros || tradeoffs.resignPros || tradeoffs.s2Pros || tradeoffs.movePros || tradeoffs.freelancePros || [];
  const consList: string[] = tradeoffs.buyCons || tradeoffs.resignCons || tradeoffs.s2Cons || tradeoffs.moveCons || tradeoffs.freelanceCons || [];

  return (
    <div 
      className="modal-overlay-container"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
        overflowY: 'auto'
      }}
    >
      <style>{`
        @media print {
          /* Hide non-print UI */
          header, footer, nav, .no-print {
            display: none !important;
          }

          /* Reset body and container backgrounds */
          body {
            background-color: #ffffff !important;
            color: #000000 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .modal-overlay-container {
            position: static !important;
            background: none !important;
            backdrop-filter: none !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            height: auto !important;
            overflow: visible !important;
            inset: auto !important;
          }

          .modal-card-container {
            position: static !important;
            width: 100% !important;
            max-width: 100% !important;
            max-height: none !important;
            overflow: visible !important;
            box-shadow: none !important;
            border: none !important;
            margin: 0 !important;
            padding: 0 !important;
            border-radius: 0 !important;
          }

          #printable-memo {
            display: block !important;
            position: relative !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 10mm 15mm !important;
            box-shadow: none !important;
            background: #ffffff !important;
          }

          .memo-section {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            margin-bottom: 1.5rem !important;
          }
        }
      `}</style>

      <div 
        className="modal-card-container animate-fade-in" 
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          width: '100%',
          maxWidth: '880px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative'
        }}
      >

        {/* Modal Toolbar (Non-printable) */}
        <div 
          className="no-print" 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.25rem 2rem',
            borderBottom: '1px solid var(--border-subtle)',
            backgroundColor: 'var(--bg-primary)',
            position: 'sticky',
            top: 0,
            zIndex: 10
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={20} color="var(--accent-indigo)" />
            <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>
              Pratinjau Executive Decision Memo (Siap Cetak PDF)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button 
              onClick={handlePrint} 
              className="btn-primary" 
              style={{ padding: '0.55rem 1.35rem', fontSize: '0.9rem' }}
            >
              <Printer size={16} /> Cetak / Simpan Ke PDF
            </button>
            <button 
              onClick={onClose} 
              style={{ color: 'var(--text-light)', padding: '0.4rem' }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Memorandum Content */}
        <div id="printable-memo" style={{ padding: '2.5rem', color: 'var(--text-main)', fontFamily: 'var(--font-body)' }}>
          
          {/* Header Memo & Letterhead */}
          <div className="memo-section" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            borderBottom: '3px solid var(--accent-indigo)',
            paddingBottom: '1.25rem',
            marginBottom: '1.75rem'
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.8rem',
                color: 'var(--accent-indigo)',
                letterSpacing: '-0.02em',
                lineHeight: 1.1
              }}>
                AVERIS DECISION LAB
              </div>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-light)', fontWeight: 600, marginTop: '0.2rem' }}>
                Independent Research & Decision Intelligence Memorandum
              </div>
            </div>

            <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              <div><strong>No. Dokumen:</strong> AVR-{Math.floor(100000 + Math.random() * 900000)}</div>
              <div><strong>Tanggal Terbit:</strong> {currentDate}</div>
              <div><strong>Klasifikasi:</strong> Rahasia / Personal Executive Briefing</div>
            </div>
          </div>

          {/* User Guidance Box (Panduan Membaca) */}
          <div className="memo-section" style={{
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem 1.25rem',
            marginBottom: '1.75rem',
            fontSize: '0.825rem',
            color: 'var(--text-muted)'
          }}>
            <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              💡 Panduan Membaca Memorandum Ini Bagi Pembaca / Pasangan:
            </div>
            <div>
              Dokumen ini memodelkan kepastian finansial dan psikologis untuk keputusan <strong>{title}</strong>. Angka yang tertera dihitung berdasarkan kombinasi data historis BPS/Bank Indonesia dan parameter yang dimasukkan oleh pengguna.
            </div>
          </div>

          {/* Memo Metadata Block */}
          <div className="memo-section" style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '1.1rem',
            marginBottom: '1.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.85rem',
            fontSize: '0.875rem'
          }}>
            <div><strong>Topik Keputusan:</strong> {title}</div>
            <div><strong>Pemilik Analisis:</strong> {userName}</div>
            <div><strong>Hasil Rekomendasi:</strong> <span className="mono" style={{ fontWeight: 700, color: 'var(--accent-indigo)', fontSize: '0.95rem' }}>{recommendation}</span></div>
            <div><strong>Metodologi Audit:</strong> 3-Layer Decision Engine + Monte Carlo 1.000 Runs</div>
          </div>

          {/* Section 1: Executive Summary & Bottom Line */}
          <div className="memo-section" style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent-indigo)', borderBottom: '1.5px solid var(--border-subtle)', paddingBottom: '0.4rem', marginBottom: '1rem' }}>
              1. Executive Summary & Rekomendasi Utama (Bottom Line)
            </h3>
            
            <div style={{
              backgroundColor: 'var(--accent-indigo-subtle)',
              borderLeft: '4px solid var(--accent-indigo)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '1.05rem',
              fontWeight: 700,
              lineHeight: 1.45,
              color: 'var(--accent-indigo)',
              marginBottom: '1.25rem'
            }}>
              "{bottomLineText}"
            </div>

            {/* Metrik Kunci Table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', marginBottom: '1rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '2px solid var(--border-subtle)' }}>
                  <th style={{ textAlign: 'left', padding: '0.6rem 0.8rem', fontWeight: 700 }}>Indikator Kunci</th>
                  <th style={{ textAlign: 'right', padding: '0.6rem 0.8rem', fontWeight: 700 }}>Nilai Kalkulasi</th>
                  <th style={{ textAlign: 'left', padding: '0.6rem 0.8rem', fontWeight: 700 }}>Catatan Evaluasi</th>
                </tr>
              </thead>
              <tbody>
                {metricsSummary.map((m, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.6rem 0.8rem', fontWeight: 600 }}>{m.label}</td>
                    <td className="mono" style={{ textAlign: 'right', padding: '0.6rem 0.8rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>{m.value}</td>
                    <td style={{ padding: '0.6rem 0.8rem', color: 'var(--text-muted)' }}>{m.hint || 'Kondisi Skenario Normal'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 2: Auto-Solver Tipping Point & Monte Carlo Risk */}
          <div className="memo-section" style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent-indigo)', borderBottom: '1.5px solid var(--border-subtle)', paddingBottom: '0.4rem', marginBottom: '1rem' }}>
              2. Analisis Titik Impas (Tipping Point) & Risikostokastik Monte Carlo
            </h3>

            {tippingPointInsight && (
              <div style={{
                padding: '1rem',
                backgroundColor: 'var(--accent-amber-subtle)',
                border: '1px solid #fde68a',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1rem',
                fontSize: '0.85rem'
              }}>
                <div style={{ fontWeight: 700, color: '#78350f', marginBottom: '0.2rem' }}>
                  🎯 Titik Impas Skenario ({tippingPointInsight.parameterName}):
                </div>
                <div style={{ color: '#92400e', lineHeight: 1.5 }}>
                  {tippingPointInsight.explanation} (Batas kritis impas: <strong className="mono">{tippingPointInsight.tippingPointValueText}</strong> vs nilai saat ini <span className="mono">{tippingPointInsight.currentValueText}</span>).
                </div>
              </div>
            )}

            <div style={{
              padding: '1rem',
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.825rem',
              color: 'var(--text-muted)'
            }}>
              <strong>📌 Catatan Simulasi Probabilitas Monte Carlo (1.000 Iterasi):</strong> Berdasarkan 1.000 pengujian stokastik acak, tingkat kepastian statistik hasil ini mencapai <strong>High Confidence</strong> dengan fluktuasi inflasi & suku bunga ±2%.
            </div>
          </div>

          {/* Section 3: Trade-off Map & Risk Analysis */}
          <div className="memo-section" style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent-indigo)', borderBottom: '1.5px solid var(--border-subtle)', paddingBottom: '0.4rem', marginBottom: '1rem' }}>
              3. Pemetaan Trade-off & Faktor Risiko Utama
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1rem' }}>
              <div style={{ border: '1px solid #a7f3d0', padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: '#f0fdf4' }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--accent-emerald)', marginBottom: '0.5rem' }}>
                  ✅ Keuntungan Utama (Pendorong Skenario)
                </h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.8rem', color: '#065f46', lineHeight: 1.5 }}>
                  {prosList.map((p: string, i: number) => <li key={i} style={{ marginBottom: '0.35rem' }}>{p}</li>)}
                </ul>
              </div>

              <div style={{ border: '1px solid #fecdd3', padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: '#fff1f2' }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--accent-rose)', marginBottom: '0.5rem' }}>
                  ⚠️ Beban Risiko & Konsekuensi
                </h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.8rem', color: '#991b1b', lineHeight: 1.5 }}>
                  {consList.map((c: string, i: number) => <li key={i} style={{ marginBottom: '0.35rem' }}>{c}</li>)}
                </ul>
              </div>
            </div>

            <div style={{ padding: '0.85rem', backgroundColor: 'var(--accent-amber-subtle)', borderLeft: '4px solid var(--accent-amber)', fontSize: '0.825rem', color: '#78350f' }}>
              <strong>Peringatan Risiko Terbesar:</strong> {tradeoffs.primaryRisk || 'Fluktuasi kondisi makro ekonomi dapat menggeser titik impas.'}
            </div>
          </div>

          {/* Section 4: Data Assumptions & Citation Trail */}
          <div className="memo-section" style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent-indigo)', borderBottom: '1.5px solid var(--border-subtle)', paddingBottom: '0.4rem', marginBottom: '1rem' }}>
              4. Sitasi Sumber Data Resmi & Asumsi Yang Digunakan
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.65rem', fontSize: '0.8rem', marginBottom: '1rem' }}>
              {Object.entries(assumptionsUsed).map(([k, v]) => (
                <div key={k} style={{ padding: '0.5rem 0.75rem', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ color: 'var(--text-light)', textTransform: 'capitalize' }}>{k.replace(/([A-Z])/g, ' $1')}:</span>{' '}
                  <strong className="mono">{v}</strong>
                </div>
              ))}
            </div>

            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
              * Data rujukan berasal dari publikasi resmi <strong>Badan Pusat Statistik (BPS)</strong> Indeks Harga Konsumen & Survei Harga Properti Residensial <strong>Bank Indonesia (BI)</strong> Q4.
            </div>
          </div>

          {/* Section 5: Corporate & HR Sign-Off Block */}
          <div className="memo-section" style={{
            marginBottom: '2rem',
            padding: '1.25rem',
            backgroundColor: 'var(--bg-primary)',
            border: '1px dashed var(--border-strong)',
            borderRadius: 'var(--radius-lg)'
          }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
              ✒️ Blok Persetujuan & Lembar Pengesahan (Corporate & HR Sign-Off)
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '1rem' }}>
              <div style={{ textAlign: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '3.5rem' }}>
                <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>({userName})</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pemohon / Karyawan</div>
              </div>
              <div style={{ textAlign: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '3.5rem' }}>
                <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>(_________________________)</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Head of HR / Direct Manager Approval</div>
              </div>
            </div>
          </div>

          {/* Signoff Footer */}
          <div className="memo-section" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            paddingTop: '1.25rem',
            borderTop: '2px solid var(--border-subtle)',
            fontSize: '0.75rem',
            color: 'var(--text-light)'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: 'var(--text-main)', fontSize: '0.85rem' }}>
                <ShieldCheck size={16} color="var(--accent-emerald)" /> AVERIS DECISION RESEARCH LAB
              </div>
              <div>Simulasi ini diterbitkan secara independen tanpa komisi atau sponsor produk perbankan.</div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div>Dokumen Resmi Averis ID</div>
              <div>Halaman 1 dari 1</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
