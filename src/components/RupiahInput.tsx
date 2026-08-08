import React, { useState, useEffect } from 'react';

interface RupiahInputProps {
  label: string;
  value: number;
  onChange: (newValue: number) => void;
  placeholder?: string;
  sublabel?: string;
  step?: number;
}

export function formatRupiahDisplay(val: number): string {
  if (val === 0 || isNaN(val)) return '';
  return new Intl.NumberFormat('id-ID').format(val);
}

export function parseRupiahRaw(str: string): number {
  const digitsOnly = str.replace(/\D/g, '');
  return digitsOnly ? parseInt(digitsOnly, 10) : 0;
}

export function formatShortIndonesianNumber(num: number): string {
  if (num >= 1000000000) {
    return `Rp ${(num / 1000000000).toFixed(num % 1000000000 === 0 ? 0 : 2)} Miliar`;
  }
  if (num >= 1000000) {
    return `Rp ${(num / 1000000).toFixed(num % 1000000 === 0 ? 0 : 1)} Juta`;
  }
  if (num >= 1000) {
    return `Rp ${(num / 1000).toFixed(0)} Ribu`;
  }
  return `Rp ${num}`;
}

export const RupiahInput: React.FC<RupiahInputProps> = ({
  label,
  value,
  onChange,
  placeholder = '0',
  sublabel,
  step = 1000000
}) => {
  const [displayValue, setDisplayValue] = useState<string>(formatRupiahDisplay(value));

  // Sync internal display if external value changes
  useEffect(() => {
    setDisplayValue(formatRupiahDisplay(value));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawText = e.target.value;
    const numericVal = parseRupiahRaw(rawText);
    setDisplayValue(numericVal === 0 ? '' : formatRupiahDisplay(numericVal));
    onChange(numericVal);
  };

  const handleQuickAdd = (amount: number) => {
    const newVal = Math.max(0, value + amount);
    onChange(newVal);
  };

  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {sublabel && <div className="form-sublabel">{sublabel}</div>}

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <div style={{
          position: 'absolute',
          left: '0.85rem',
          fontWeight: 700,
          color: 'var(--accent-indigo)',
          fontSize: '0.9rem',
          pointerEvents: 'none',
          userSelect: 'none'
        }}>
          Rp
        </div>

        <input
          type="text"
          className="form-input mono"
          style={{
            paddingLeft: '2.75rem',
            fontWeight: 600,
            fontSize: '1rem',
            letterSpacing: '0.02em'
          }}
          placeholder={placeholder}
          value={displayValue}
          onChange={handleChange}
        />
      </div>

      {/* Helper text showing short readable Indonesian nominal */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.35rem' }}>
        <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)', fontWeight: 600 }}>
          {value > 0 ? formatShortIndonesianNumber(value) : 'Rp 0'}
        </span>

        <div style={{ display: 'flex', gap: '0.3rem' }}>
          <button
            type="button"
            onClick={() => handleQuickAdd(step)}
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              padding: '0.15rem 0.45rem',
              borderRadius: '4px',
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            +{formatShortIndonesianNumber(step).replace('Rp ', '')}
          </button>
          <button
            type="button"
            onClick={() => handleQuickAdd(step * 5)}
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              padding: '0.15rem 0.45rem',
              borderRadius: '4px',
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            +{formatShortIndonesianNumber(step * 5).replace('Rp ', '')}
          </button>
        </div>
      </div>
    </div>
  );
};
