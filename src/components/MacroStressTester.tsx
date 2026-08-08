import React from 'react';
import { ShieldAlert, TrendingDown, RefreshCw, Zap } from 'lucide-react';
import { MACRO_PRESETS, MacroPreset } from '../data/macroStressPresets';

interface MacroStressTesterProps {
  selectedPresetId: string;
  onSelectPreset: (preset: MacroPreset) => void;
}

export const MacroStressTester: React.FC<MacroStressTesterProps> = ({
  selectedPresetId,
  onSelectPreset
}) => {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-xl)',
      padding: '1.5rem',
      marginBottom: '1.5rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <ShieldAlert size={20} color="var(--accent-amber)" />
        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Macro-Economic Stress Testing (Stress Test Makro 1-Klik)
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Uji ketahanan keputusan Anda terhadap skenario gejolak ekonomi, lonjakan suku bunga, atau stagnasi pasar kerja.
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '0.75rem'
      }}>
        {MACRO_PRESETS.map((preset) => {
          const isSelected = selectedPresetId === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              style={{
                padding: '0.9rem',
                borderRadius: 'var(--radius-lg)',
                border: `2px solid ${isSelected ? 'var(--accent-indigo)' : 'var(--border-subtle)'}`,
                backgroundColor: isSelected ? 'var(--accent-indigo-subtle)' : 'var(--bg-primary)',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  {preset.name}
                </span>
                {isSelected && (
                  <span className="mono" style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                    ✓ AKTIF
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.3 }}>
                {preset.tagline}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
