import React from 'react';
import { Columns, Compass, Trash2, ArrowRight } from 'lucide-react';
import { SavedRun } from '../App';

interface ScenarioComparisonCanvasProps {
  savedRuns: SavedRun[];
  setActiveTab: (tab: string) => void;
  onClearRun: (index: number) => void;
}

export const ScenarioComparisonCanvas: React.FC<ScenarioComparisonCanvasProps> = ({
  savedRuns,
  setActiveTab,
  onClearRun
}) => {
  // Compare up to 3 runs
  const compareRuns = savedRuns.slice(0, 3);

  if (compareRuns.length === 0) {
    return (
      <div style={{
        backgroundColor: '#ffffff',
        border: '2px dashed var(--border-strong)',
        borderRadius: 'var(--radius-xl)',
        padding: '4rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent-indigo-subtle)',
          color: 'var(--accent-indigo)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Columns size={26} />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>
          Belum Ada Skenario Tersimpan Untuk Dibandingkan
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: '420px' }}>
          Jalankan simulasi dan simpan minimal 2 skenario (misal: *KPR vs Sewa Jakarta* dan *Pindah Kota*) untuk melihat matriks perbandingan *side-by-side*.
        </p>
        <button onClick={() => setActiveTab('hub')} className="btn-primary" style={{ marginTop: '0.5rem' }}>
          <Compass size={18} /> Jalankan Simulasi Pertama
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Table / Side-by-side Matrix Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${compareRuns.length}, 1fr)`,
        gap: '1.5rem'
      }}>
        {compareRuns.map((run, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#ffffff',
              border: '2px solid var(--border-subtle)',
              borderRadius: 'var(--radius-xl)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: 'var(--shadow-md)',
              position: 'relative'
            }}
          >
            <div style={{
              position: 'absolute',
              top: '-12px',
              left: '1.5rem',
              backgroundColor: 'var(--accent-indigo)',
              color: '#ffffff',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.2rem 0.75rem',
              borderRadius: '999px'
            }}>
              Skenario {idx + 1}
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '0.5rem', marginBottom: '0.75rem' }}>
                <span className="badge badge-indigo">{run.recommendation}</span>
                <button onClick={() => onClearRun(idx)} style={{ color: 'var(--accent-rose)', padding: '0.2rem' }}>
                  <Trash2 size={16} />
                </button>
              </div>

              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                {run.title}
              </h3>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '1rem' }}>
                Disimpan pada {run.date}
              </div>

              <div style={{
                backgroundColor: 'var(--bg-primary)',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                color: 'var(--text-muted)',
                lineHeight: 1.5,
                marginBottom: '1.25rem',
                border: '1px solid var(--border-subtle)'
              }}>
                "{run.summary}"
              </div>
            </div>

            <button
              onClick={() => setActiveTab(run.simulatorId)}
              className="btn-secondary"
              style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}
            >
              Buka Detail Skenario <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
