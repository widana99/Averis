import React, { useState, useEffect } from 'react';
import { ShoppingBag, Home, Bus, Smile, HeartHandshake, ShieldCheck, ChevronDown, ChevronUp, Sparkles, RefreshCw } from 'lucide-react';
import { RupiahInput } from './RupiahInput';
import { getCityLivingCostBreakdown } from '../data/cityDefaults';

export interface DetailedExpenseBreakdown {
  food: number; // Makan & Groceries
  housingUtilities: number; // Listrik, Air, Wi-Fi, Pulsa
  transport: number; // Bensin, KRL, Transport Online, Servis
  lifestyle: number; // Hangout, Streaming, Hobi
  familySendHome: number; // Transfer Orang Tua / Tanggungan
  healthBpjs: number; // Asuransi / BPJS Mandiri
}

export interface DetailedExpenseBreakdownInputProps {
  cityCode?: string;
  value: DetailedExpenseBreakdown;
  onChange: (newBreakdown: DetailedExpenseBreakdown, totalMonthlyExpense: number) => void;
  label?: string;
}

export const DetailedExpenseBreakdownInput: React.FC<DetailedExpenseBreakdownInputProps> = ({
  cityCode = 'jakarta',
  value,
  onChange,
  label = 'Rincian Realitas Pengeluaran Hidup Bulanan'
}) => {
  const [isOpen, setIsOpen] = useState(true);

  const totalExpense = 
    value.food + 
    value.housingUtilities + 
    value.transport + 
    value.lifestyle + 
    value.familySendHome + 
    value.healthBpjs;

  const handleUpdate = (field: keyof DetailedExpenseBreakdown, val: number) => {
    const updated = { ...value, [field]: val };
    const newTotal = 
      updated.food + 
      updated.housingUtilities + 
      updated.transport + 
      updated.lifestyle + 
      updated.familySendHome + 
      updated.healthBpjs;
    onChange(updated, newTotal);
  };

  const handleAutoFillCityData = () => {
    const cityData = getCityLivingCostBreakdown(cityCode);
    const updated: DetailedExpenseBreakdown = {
      food: cityData.food,
      housingUtilities: cityData.utilities,
      transport: cityData.transport,
      lifestyle: cityData.lifestyle,
      familySendHome: cityData.familySendHome,
      healthBpjs: cityData.healthBpjs
    };
    const newTotal = 
      updated.food + 
      updated.housingUtilities + 
      updated.transport + 
      updated.lifestyle + 
      updated.familySendHome + 
      updated.healthBpjs;
    onChange(updated, newTotal);
  };

  return (
    <div style={{
      backgroundColor: 'var(--bg-primary)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-xl)',
      padding: '1.25rem 1.5rem',
      marginBottom: '1.25rem'
    }}>
      {/* Header Bar */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          userSelect: 'none'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={18} color="var(--accent-indigo)" />
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>
              {label}
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.2rem 0 0' }}>
            Total Pengeluaran Riil: <strong className="mono" style={{ color: 'var(--accent-indigo)' }}>Rp {(totalExpense / 1e6).toFixed(2)} Jt/bulan</strong>
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleAutoFillCityData();
            }}
            className="btn btn-secondary"
            style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Sparkles size={14} color="var(--accent-indigo)" />
            <span>Auto-Fill Data Kota</span>
          </button>

          <div style={{ color: 'var(--text-light)' }}>
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>
      </div>

      {/* Expanded Granular Inputs */}
      {isOpen && (
        <div className="animate-fade-in" style={{
          marginTop: '1.25rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem'
        }}>
          <div>
            <RupiahInput
              label="Biaya Makan & Bahan Pokok"
              sublabel="Makan harian, warung, groceries, kopi"
              value={value.food}
              onChange={(val) => handleUpdate('food', val)}
            />
          </div>

          <div>
            <RupiahInput
              label="Utilitas & Tempat Tinggal"
              sublabel="Listrik PLN, Air, Wi-Fi, Pulsa HP"
              value={value.housingUtilities}
              onChange={(val) => handleUpdate('housingUtilities', val)}
            />
          </div>

          <div>
            <RupiahInput
              label="Biaya Transportasi Bulanan"
              sublabel="BBM, KRL, Ojol, Parkir & Servis"
              value={value.transport}
              onChange={(val) => handleUpdate('transport', val)}
            />
          </div>

          <div>
            <RupiahInput
              label="Gaya Hidup & Hiburan"
              sublabel="Hangout weekend, streaming, hobi"
              value={value.lifestyle}
              onChange={(val) => handleUpdate('lifestyle', val)}
            />
          </div>

          <div>
            <RupiahInput
              label="Transfer Orang Tua / Family"
              sublabel="Uang bulanan keluarga/tanggungan"
              value={value.familySendHome}
              onChange={(val) => handleUpdate('familySendHome', val)}
            />
          </div>

          <div>
            <RupiahInput
              label="Asuransi & BPJS Kesehatan"
              sublabel="BPJS Kesehatan & Asuransi Mandiri"
              value={value.healthBpjs}
              onChange={(val) => handleUpdate('healthBpjs', val)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
