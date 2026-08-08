import React from 'react';
import { Columns, Scale } from 'lucide-react';
import { ScenarioComparisonCanvas } from '../components/ScenarioComparisonCanvas';
import { SavedRun } from '../App';

interface ComparePageProps {
  savedRuns: SavedRun[];
  setActiveTab: (tab: string) => void;
  onClearRun: (index: number) => void;
}

export const ComparePage: React.FC<ComparePageProps> = ({
  savedRuns,
  setActiveTab,
  onClearRun
}) => {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1.5rem' }}>
      <div>
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-indigo)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Scale size={16} /> Decision Matrix Canvas
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginTop: '0.2rem', color: 'var(--text-main)' }}>
          Bandingkan Skenario Side-by-Side
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
          Bandingkan hingga 3 skenario keputusan tersimpan secara berdampingan untuk menilai *Net Worth*, risiko, dan kecocokan psikologis.
        </p>
      </div>

      <ScenarioComparisonCanvas
        savedRuns={savedRuns}
        setActiveTab={setActiveTab}
        onClearRun={onClearRun}
      />
    </div>
  );
};
