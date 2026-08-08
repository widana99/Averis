import React from 'react';
import { BarChart2, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';
import { MonteCarloResult } from '../engines/monteCarloEngine';

interface MonteCarloCardProps {
  result: MonteCarloResult;
  optionAName: string;
  optionBName: string;
}

export const MonteCarloCard: React.FC<MonteCarloCardProps> = ({
  result,
  optionAName,
  optionBName
}) => {
  const isOptionAWinner = result.winRatePercent >= 50;

  // Simple histogram bucket generation from samples
  const minVal = Math.min(...result.distributionSamples);
  const maxVal = Math.max(...result.distributionSamples);
  const range = maxVal - minVal || 1;

  // 12 bucket histogram
  const bucketCounts = new Array(12).fill(0);
  result.distributionSamples.forEach(val => {
    const bucketIdx = Math.min(11, Math.floor(((val - minVal) / range) * 12));
    bucketCounts[bucketIdx]++;
  });
  const maxBucketCount = Math.max(...bucketCounts, 1);

  return (
    <div style={{
      backgroundColor: '#ffffff',
      border: '1px solid var(--border-strong)',
      borderRadius: 'var(--radius-xl)',
      padding: '1.75rem',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            backgroundColor: 'var(--accent-indigo-subtle)',
            color: 'var(--accent-indigo)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <BarChart2 size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Simulasi Stokastik Monte Carlo (1.000 Iterasi)
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Analisis probabilitas statistik berbasis fluktuasi acak inflasi, bunga, dan return investasi.
            </p>
          </div>
        </div>

        <span className="mono" style={{
          backgroundColor: isOptionAWinner ? 'var(--accent-emerald-subtle)' : 'var(--accent-amber-subtle)',
          color: isOptionAWinner ? 'var(--accent-emerald)' : 'var(--accent-amber)',
          fontSize: '0.8rem',
          fontWeight: 700,
          padding: '0.25rem 0.75rem',
          borderRadius: '999px'
        }}>
          Win Rate {result.winRatePercent.toFixed(1)}%
        </span>
      </div>

      {/* Main Probabilistic Stat Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '1rem',
        padding: '1.25rem',
        backgroundColor: 'var(--bg-primary)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-subtle)',
        marginBottom: '1.5rem'
      }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 600 }}>Probabilitas Keunggulan</div>
          <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: isOptionAWinner ? 'var(--accent-emerald)' : 'var(--accent-amber)', marginTop: '0.1rem' }}>
            {result.winRatePercent.toFixed(1)}%
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            {isOptionAWinner ? `${optionAName} lebih unggul` : `${optionBName} lebih aman`}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 600 }}>Ekspektasi Rata-rata (Mean)</div>
          <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--accent-indigo)', marginTop: '0.1rem' }}>
            {result.meanDifference >= 0 ? '+' : ''}Rp {(result.meanDifference / 1e6).toFixed(1)} Jt
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Selisih Kekayaan 10 Thn</div>
        </div>

        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 600 }}>Rentang 95% Confidence Interval</div>
          <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.4rem' }}>
            Rp {(result.p5Difference / 1e6).toFixed(0)} Jt s.d Rp {(result.p95Difference / 1e6).toFixed(0)} Jt
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Range Hasil (Skenario Buruk s.d Terbaik)</div>
        </div>
      </div>

      {/* Histogram Bar Chart */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 600, marginBottom: '0.5rem' }}>
          <span>Downside Risk (P5: Rp {(result.p5Difference / 1e6).toFixed(0)} Jt)</span>
          <span>Distribus Hasil (1.000 Sample Runs)</span>
          <span>Upside Best Case (P95: Rp {(result.p95Difference / 1e6).toFixed(0)} Jt)</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '60px', padding: '0 0.5rem' }}>
          {bucketCounts.map((cnt, idx) => {
            const heightPct = (cnt / maxBucketCount) * 100;
            const isNegative = idx < 5;
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: `${Math.max(10, heightPct)}%`,
                  backgroundColor: isNegative ? '#fca5a5' : '#818cf8',
                  borderRadius: '3px 3px 0 0',
                  transition: 'height 0.3s ease'
                }}
                title={`Bucket ${idx + 1}: ${cnt} trial`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
