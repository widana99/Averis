import React from 'react';
import { BrainCircuit, Info } from 'lucide-react';

export interface PsychQuestion {
  id: string;
  label: string;
  description: string;
  minLabel: string;
  maxLabel: string;
  value: number; // 1 to 5
}

interface PsychQuestionsStepProps {
  questions: PsychQuestion[];
  onQuestionChange: (id: string, value: number) => void;
}

export const PsychQuestionsStep: React.FC<PsychQuestionsStepProps> = ({
  questions,
  onQuestionChange
}) => {
  return (
    <div style={{
      backgroundColor: 'var(--bg-surface-elevated)',
      border: '1px solid var(--border-strong)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.75rem',
      marginBottom: '2rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          backgroundColor: 'var(--accent-indigo-subtle)',
          color: 'var(--accent-indigo)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <BrainCircuit size={20} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
            Kontekstualisasi Psikologis & Preferensi
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Jawaban Anda menyesuaikan interpretasi hasil angka agar sesuai dengan kondisi psikologis nyata Anda.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {questions.map((q, idx) => (
          <div 
            key={q.id}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.925rem', color: 'var(--text-main)' }}>
                {idx + 1}. {q.label}
              </label>
              <span className="mono" style={{
                backgroundColor: 'var(--accent-indigo-subtle)',
                color: 'var(--accent-indigo)',
                fontSize: '0.8rem',
                fontWeight: 700,
                padding: '0.15rem 0.6rem',
                borderRadius: '999px'
              }}>
                Skala {q.value}/5
              </span>
            </div>
            
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {q.description}
            </p>

            <div className="slider-container">
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={q.value}
                onChange={(e) => onQuestionChange(q.id, parseInt(e.target.value, 10))}
              />
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.75rem',
              color: 'var(--text-light)',
              marginTop: '0.5rem',
              fontWeight: 500
            }}>
              <span>1: {q.minLabel}</span>
              <span>5: {q.maxLabel}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '1.25rem',
        padding: '0.75rem 1rem',
        backgroundColor: '#ffffff',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <Info size={16} color="var(--accent-indigo)" style={{ flexShrink: 0 }} />
        <span>
          Averis tidak melakukan diagnosis medis. Pertanyaan ini murni untuk menimbang pembobotan toleransi risiko dalam kalkulasi keputusan.
        </span>
      </div>
    </div>
  );
};
