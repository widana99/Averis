import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp, 
  Bookmark, 
  Share2, 
  BookOpenCheck,
  Zap,
  Layers,
  ArrowRight,
  Printer,
  Compass,
  Target,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { SOURCES_REGISTRY } from '../data/sourcesRegistry';
import { MonteCarloCard } from './MonteCarloCard';
import { MacroStressTester } from './MacroStressTester';
import { ExecutiveMemoModal } from './ExecutiveMemoModal';
import { ActionableChecklist } from './ActionableChecklist';
import { SocialShareModal } from './SocialShareModal';
import { runMonteCarloKprSewa } from '../engines/monteCarloEngine';
import { MACRO_PRESETS, MacroPreset } from '../data/macroStressPresets';

export interface ResultViewProps {
  simulatorTitle: string;
  recommendation: string;
  bottomLineText: string;
  tradeoffs: {
    buyPros?: string[];
    buyCons?: string[];
    resignPros?: string[];
    resignCons?: string[];
    s2Pros?: string[];
    s2Cons?: string[];
    movePros?: string[];
    moveCons?: string[];
    freelancePros?: string[];
    freelanceCons?: string[];
    keySensitivities: string[];
    primaryRisk: string;
  };
  assumptionsUsed: Record<string, string>;
  metricsSummary: Array<{ label: string; value: string; hint?: string }>;
  tippingPointInsight?: {
    parameterName: string;
    currentValueText: string;
    tippingPointValueText: string;
    explanation: string;
    sensitivityStatus: 'HIGH' | 'MODERATE' | 'LOW';
  };
  onSaveRun: () => void;
  isSaved?: boolean;
}

export const ResultView: React.FC<ResultViewProps> = ({
  simulatorTitle,
  recommendation,
  bottomLineText,
  tradeoffs,
  assumptionsUsed,
  metricsSummary,
  tippingPointInsight,
  onSaveRun,
  isSaved = false
}) => {
  const [showAssumptions, setShowAssumptions] = useState(false);
  const [showExecutiveMemo, setShowExecutiveMemo] = useState(false);
  const [showSocialShareModal, setShowSocialShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedMacroPreset, setSelectedMacroPreset] = useState<string>('BASELINE');

  // Generate 1000-trial Monte Carlo simulation
  const monteCarloResult = runMonteCarloKprSewa(
    900000000, 20, 0.055, 3, 0.105, 15, 3500000, 0.065, 0.05, 0.07, 1000
  );

  const getBadgeStyle = (rec: string) => {
    if (rec.includes('BUY') || rec.includes('RESIGN_NOW') || rec.includes('S2_NOW') || rec.includes('MOVE') || rec.includes('FREELANCE')) {
      return { bg: 'var(--accent-emerald-subtle)', color: 'var(--accent-emerald)', border: '#a7f3d0', label: 'Rekomendasi Utama' };
    }
    if (rec.includes('RENT') || rec.includes('PREPARE') || rec.includes('PARTTIME') || rec.includes('STAY')) {
      return { bg: 'var(--accent-amber-subtle)', color: 'var(--accent-amber)', border: '#fde68a', label: 'Rekomendasi Konservatif' };
    }
    return { bg: 'var(--accent-indigo-subtle)', color: 'var(--accent-indigo)', border: '#c7d2fe', label: 'Skenario Seimbang' };
  };

  const badgeStyle = getBadgeStyle(recommendation);
  const prosList = tradeoffs.buyPros || tradeoffs.resignPros || tradeoffs.s2Pros || tradeoffs.movePros || tradeoffs.freelancePros || [];
  const consList = tradeoffs.buyCons || tradeoffs.resignCons || tradeoffs.s2Cons || tradeoffs.moveCons || tradeoffs.freelanceCons || [];

  const handleShare = () => {
    setShowSocialShareModal(true);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* MACRO STRESS TEST PRESET BAR */}
      <MacroStressTester
        selectedPresetId={selectedMacroPreset}
        onSelectPreset={(p) => setSelectedMacroPreset(p.id)}
      />

      {/* LAYER 1: BOTTOM LINE */}
      <div style={{
        backgroundColor: '#ffffff',
        border: `2px solid ${badgeStyle.border}`,
        borderRadius: 'var(--radius-xl)',
        padding: '2rem',
        boxShadow: 'var(--shadow-lg)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          backgroundColor: badgeStyle.bg,
          color: badgeStyle.color,
          padding: '0.4rem 1.25rem',
          borderBottomLeftRadius: 'var(--radius-md)',
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase'
        }}>
          {badgeStyle.label}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <Zap size={20} color="var(--accent-indigo)" />
          <span style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-light)' }}>
            1. Bottom Line ({simulatorTitle})
          </span>
        </div>

        <h2 style={{
          fontSize: '1.45rem',
          fontWeight: 700,
          color: 'var(--text-main)',
          lineHeight: 1.4,
          marginBottom: '1.5rem',
          paddingRight: '2rem'
        }}>
          "{bottomLineText}"
        </h2>

        {/* Key Numerical Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid var(--border-subtle)'
        }}>
          {metricsSummary.map((m, i) => (
            <div key={i} style={{
              backgroundColor: 'var(--bg-primary)',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)'
            }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>{m.label}</div>
              <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-indigo)', marginTop: '0.25rem' }}>
                {m.value}
              </div>
              {m.hint && <div style={{ fontSize: '0.7rem', color: 'var(--text-light)', marginTop: '0.2rem' }}>{m.hint}</div>}
            </div>
          ))}
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button 
            onClick={onSaveRun}
            className="btn-primary"
            style={{
              backgroundColor: isSaved ? 'var(--accent-emerald)' : 'var(--accent-indigo)'
            }}
          >
            <Bookmark size={17} />
            {isSaved ? 'Tersimpan di Dashboard' : 'Simpan Hasil Decision Run'}
          </button>

          <button 
            onClick={() => setShowExecutiveMemo(true)}
            className="btn-secondary"
          >
            <Printer size={17} />
            Cetak Executive Memo (PDF)
          </button>

          <button 
            onClick={handleShare}
            className="btn-secondary"
            style={{ backgroundColor: 'var(--accent-indigo-subtle)', color: 'var(--accent-indigo)', borderColor: '#c7d2fe' }}
          >
            <Share2 size={17} />
            Bagikan ke IG / WA
          </button>
        </div>
      </div>

      {/* REALISTIC LIVING CASHFLOW BREAKDOWN CARD */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.5rem 2rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--accent-indigo)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <Compass size={18} />
          <span>Realitas Pengeluaran & Peta Arus Kas Harian</span>
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
          Analisis Realitas Kehidupan Riil (Struktur 50/30/20)
        </h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
          Model kalkulasi telah menyerap pengeluaran riil seperti biaya makan harian, listrik/utilitas, transportasi, BPJS mandiri, dan alokasi orang tua.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ backgroundColor: 'var(--bg-primary)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Kebutuhan Pokok (Needs 50%)</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
              Makan, Utilitas & Tempat Tinggal
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', marginTop: '0.25rem', fontWeight: 600 }}>
              Terhitung dalam Simulasi
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--bg-primary)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Gaya Hidup & Sosial (Wants 30%)</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
              Hangout, Subskripsi & Transport
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-indigo)', marginTop: '0.25rem', fontWeight: 600 }}>
              Termasuk Diskon Buffer
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--bg-primary)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Tabungan & Investasi (Savings 20%)</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
              Selisih Modal & Net Worth 10 Thn
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-amber)', marginTop: '0.25rem', fontWeight: 600 }}>
              Hasil Keputusan Rasional
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONABLE 5-STEP CHECKLIST */}
      <ActionableChecklist
        recommendation={recommendation}
        simulatorTitle={simulatorTitle}
      />

      {/* MONTE CARLO STOCHASTIC RISK CARD */}
      <MonteCarloCard
        result={monteCarloResult}
        optionAName="KPR / Opsi A"
        optionBName="Sewa / Opsi B"
      />

      {/* TIPPING POINT SOLVER INSIGHT BLOCK */}
      {tippingPointInsight && (
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid var(--border-strong)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.5rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1rem'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            backgroundColor: 'var(--accent-indigo-subtle)',
            color: 'var(--accent-indigo)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Target size={22} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                Auto-Solver Tipping Point: {tippingPointInsight.parameterName}
              </h4>
              <span className="mono" style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--accent-amber-subtle)', color: 'var(--accent-amber)', fontWeight: 700 }}>
                Titik Impas: {tippingPointInsight.tippingPointValueText}
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              {tippingPointInsight.explanation}
            </p>
          </div>
        </div>
      )}

      {/* LAYER 2: TRADE-OFF MAP */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-xl)',
        padding: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <Layers size={20} color="var(--accent-indigo)" />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>
            2. Trade-Off Map & Analisis Sensitivitas
          </h3>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {/* Pros Column */}
          <div style={{
            backgroundColor: 'var(--accent-emerald-subtle)',
            border: '1px solid #a7f3d0',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem'
          }}>
            <h4 style={{ color: 'var(--accent-emerald)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={18} /> Keuntungan & Pendorong Utama
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.875rem', color: '#065f46' }}>
              {prosList.map((pro, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 700 }}>•</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cons Column */}
          <div style={{
            backgroundColor: 'var(--accent-rose-subtle)',
            border: '1px solid #fecdd3',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem'
          }}>
            <h4 style={{ color: 'var(--accent-rose)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <AlertTriangle size={18} /> Konsekuensi & Beban Risiko
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.875rem', color: '#991b1b' }}>
              {consList.map((con, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 700 }}>•</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sensitivities & Primary Risk */}
        <div style={{
          backgroundColor: 'var(--bg-primary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem'
        }}>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-main)' }}>
            Faktor Sensitivitas Penentu Skenario (Tipping Points):
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
            {tradeoffs.keySensitivities.map((sens, idx) => (
              <div key={idx} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ArrowRight size={14} color="var(--accent-indigo)" />
                <span>{sens}</span>
              </div>
            ))}
          </div>

          <div style={{
            padding: '0.75rem 1rem',
            backgroundColor: 'var(--accent-amber-subtle)',
            borderLeft: '4px solid var(--accent-amber)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.825rem',
            color: '#78350f'
          }}>
            <strong>Peringatan Risiko Terbesar:</strong> {tradeoffs.primaryRisk}
          </div>
        </div>
      </div>

      {/* LAYER 3: ASUMSI & SUMBER DATA */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.5rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <button
          onClick={() => setShowAssumptions(!showAssumptions)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'none',
            border: 'none',
            fontSize: '1.05rem',
            fontWeight: 700,
            color: 'var(--text-main)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpenCheck size={20} color="var(--accent-indigo)" />
            <span>3. Panel Asumsi Digunakan & Transparansi Sumber Data</span>
          </div>
          {showAssumptions ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {showAssumptions && (
          <div className="animate-fade-in" style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Model Averis bekerja secara transparan dengan data asumsi terkini. Semua parameter di bawah ini berasal dari sitasi publik resmi dan dapat disesuaikan.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '1.75rem'
            }}>
              {Object.entries(assumptionsUsed).map(([key, val]) => (
                <div key={key} style={{
                  padding: '0.85rem',
                  backgroundColor: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)'
                }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'capitalize', fontWeight: 600 }}>
                    {key.replace(/([A-Z])/g, ' $1')}
                  </div>
                  <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                    {val}
                  </div>
                </div>
              ))}
            </div>

            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
              Referensi Sitasi Data Resmi Averis:
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {SOURCES_REGISTRY.map((src) => (
                <div key={src.id} style={{
                  padding: '0.85rem',
                  backgroundColor: 'var(--bg-surface-elevated)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.8rem'
                }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{src.title}</div>
                  <div style={{ color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                    Penerbit: <strong>{src.publisher}</strong> | Diperbarui: {src.updatedAt}
                  </div>
                  <div style={{ color: 'var(--text-light)', marginTop: '0.2rem' }}>{src.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* EXECUTIVE MEMO PRINT MODAL */}
      <ExecutiveMemoModal
        isOpen={showExecutiveMemo}
        onClose={() => setShowExecutiveMemo(false)}
        title={simulatorTitle}
        recommendation={recommendation}
        bottomLineText={bottomLineText}
        tradeoffs={tradeoffs}
        assumptionsUsed={assumptionsUsed}
        metricsSummary={metricsSummary}
      />

      {/* SOCIAL MEDIA SHARE CARD MODAL */}
      <SocialShareModal
        isOpen={showSocialShareModal}
        onClose={() => setShowSocialShareModal(false)}
        simulatorTitle={simulatorTitle}
        recommendation={recommendation}
        bottomLineText={bottomLineText}
        metricsSummary={metricsSummary}
        primaryRisk={tradeoffs.primaryRisk}
      />

    </div>
  );
};
