import React, { useState } from 'react';
import { Building2, Calculator, ShieldCheck, ArrowRight, FileText, CheckCircle2, TrendingUp, Users, DollarSign } from 'lucide-react';
import { CITY_DEFAULTS } from '../data/cityDefaults';
import { RupiahInput } from './RupiahInput';

export interface CorporateHRModuleProps {
  onGenerateCorporateMemo?: (payload: any) => void;
}

export const CorporateHRModule: React.FC<CorporateHRModuleProps> = ({
  onGenerateCorporateMemo
}) => {
  const [originCity, setOriginCity] = useState('bandung');
  const [targetCity, setTargetCity] = useState('jakarta');
  const [baseSalary, setBaseSalary] = useState(15000000);
  const [proposedRelocationAllowance, setProposedRelocationAllowance] = useState(10000000);
  const [proposedSalaryAdjustmentPercent, setProposedSalaryAdjustmentPercent] = useState(25);
  const [familyDependentsCount, setFamilyDependentsCount] = useState(2);

  const currentCityData = CITY_DEFAULTS[originCity] || CITY_DEFAULTS['bandung'];
  const targetCityData = CITY_DEFAULTS[targetCity] || CITY_DEFAULTS['jakarta'];

  // Cost of Living (COL) Ratio calculation
  const colRatio = targetCityData.costOfLivingIndex / currentCityData.costOfLivingIndex;
  
  // Parity Salary (Gaji Imbas Biaya Hidup agar daya beli tidak turun)
  const paritySalary = baseSalary * colRatio;
  
  // Offered Salary with adjustment
  const offeredSalary = baseSalary * (1 + proposedSalaryAdjustmentPercent / 100);
  
  // Purchasing Power Difference (%)
  const purchasingPowerDiffPercent = ((offeredSalary - paritySalary) / paritySalary) * 100;
  
  // Employee Retention Score (0-100)
  let retentionRiskScore = 85;
  if (purchasingPowerDiffPercent < 0) {
    retentionRiskScore = 40; // High Turnover Risk
  } else if (purchasingPowerDiffPercent < 10) {
    retentionRiskScore = 65; // Moderate Risk
  } else {
    retentionRiskScore = 95; // Strong Retention Incentivization
  }

  // Monthly Corporate Adjustment Expense
  const monthlySalaryDelta = offeredSalary - baseSalary;
  const annualCorporateDelta = (monthlySalaryDelta * 12) + proposedRelocationAllowance;

  return (
    <div style={{
      backgroundColor: '#ffffff',
      border: '2px solid var(--accent-indigo)',
      borderRadius: 'var(--radius-xl)',
      padding: '2rem',
      boxShadow: 'var(--shadow-lg)',
      marginBottom: '2rem'
    }}>
      {/* Module Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            backgroundColor: 'var(--accent-indigo)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Building2 size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-indigo)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              B2B Corporate & HR Suite
            </span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
              Kalkulator Mutasi Karyawan & Cost of Living Adjustment (COLA)
            </h2>
          </div>
        </div>

        <span className="badge badge-indigo" style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}>
          Modul Evaluasi Perusahaan
        </span>
      </div>

      {/* Input Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
            Kota Asal Karyawan
          </label>
          <select
            value={originCity}
            onChange={(e) => setOriginCity(e.target.value)}
            className="input-field"
            style={{ width: '100%' }}
          >
            {Object.values(CITY_DEFAULTS).map(city => (
              <option key={city.cityCode} value={city.cityCode}>
                {city.cityName} (Indeks: {city.costOfLivingIndex})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
            Kota Penugasan Baru
          </label>
          <select
            value={targetCity}
            onChange={(e) => setTargetCity(e.target.value)}
            className="input-field"
            style={{ width: '100%' }}
          >
            {Object.values(CITY_DEFAULTS).map(city => (
              <option key={city.cityCode} value={city.cityCode}>
                {city.cityName} (Indeks: {city.costOfLivingIndex})
              </option>
            ))}
          </select>
        </div>

        <div>
          <RupiahInput
            label="Gaji Pokok Karyawan Saat Ini"
            value={baseSalary}
            onChange={setBaseSalary}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
            Usulan Penyesuaian Gaji (%)
          </label>
          <input
            type="number"
            value={proposedSalaryAdjustmentPercent}
            onChange={(e) => setProposedSalaryAdjustmentPercent(Number(e.target.value))}
            className="input-field"
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <RupiahInput
            label="Tunjangan Relokasi Sekali Bayar"
            value={proposedRelocationAllowance}
            onChange={setProposedRelocationAllowance}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
            Tanggungan Keluarga (Orang)
          </label>
          <input
            type="number"
            value={familyDependentsCount}
            onChange={(e) => setFamilyDependentsCount(Number(e.target.value))}
            className="input-field"
            style={{ width: '100%' }}
          />
        </div>
      </div>

      {/* Analysis Output Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        backgroundColor: 'var(--bg-primary)',
        padding: '1.25rem',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-subtle)',
        marginBottom: '1.5rem'
      }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Rasio Biaya Hidup Kota (COL)</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-indigo)' }}>
            {colRatio.toFixed(2)}x <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>({colRatio > 1 ? `+${((colRatio - 1) * 100).toFixed(0)}%` : `${((colRatio - 1) * 100).toFixed(0)}%`})</span>
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>{targetCityData.cityName} vs {currentCityData.cityName}</div>
        </div>

        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Gaji Paritas Impas (Parity Salary)</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Rp {(paritySalary / 1e6).toFixed(2)} jt
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>Syarat daya beli karyawan tidak turun</div>
        </div>

        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Kenaikan Daya Beli Riil Karyawan</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: purchasingPowerDiffPercent >= 0 ? 'var(--accent-emerald)' : '#ef4444' }}>
            {purchasingPowerDiffPercent >= 0 ? `+${purchasingPowerDiffPercent.toFixed(1)}%` : `${purchasingPowerDiffPercent.toFixed(1)}%`}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>Pasca penyesuaian biaya hidup</div>
        </div>

        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Indeks Retensi Karyawan</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: retentionRiskScore >= 80 ? 'var(--accent-emerald)' : 'var(--accent-amber)' }}>
            {retentionRiskScore}/100
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>{retentionRiskScore >= 80 ? 'Sangat Aman (Low Risk)' : 'Potensi Karyawan Resign'}</div>
        </div>
      </div>

      {/* Corporate Summary & Memo Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '480px' }}>
          💡 **Rekomendasi HR**: {purchasingPowerDiffPercent >= 5 ? 
            `Paket penyesuaian gaji +${proposedSalaryAdjustmentPercent}% sangat kompetitif untuk menahan turnover karyawan saat dipindah ke ${targetCityData.cityName}.` : 
            `Usulan gaji masih di bawah titik impas paritas (${(paritySalary/1e6).toFixed(1)} jt). Disarankan menaikkan paket kompensasi minimal +${((colRatio - 1) * 100).toFixed(0)}%.`}
        </div>

        {onGenerateCorporateMemo && (
          <button
            onClick={() => onGenerateCorporateMemo({
              originCity: currentCityData.cityName,
              targetCity: targetCityData.cityName,
              baseSalary,
              offeredSalary,
              proposedRelocationAllowance,
              colRatio,
              purchasingPowerDiffPercent,
              retentionRiskScore,
              annualCorporateDelta
            })}
            className="btn btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.25rem' }}
          >
            <FileText size={18} />
            <span>Cetak Memo Mutasi HR</span>
          </button>
        )}
      </div>
    </div>
  );
};
