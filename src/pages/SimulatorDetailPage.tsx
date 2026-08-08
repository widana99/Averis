import React, { useState } from 'react';
import { ArrowLeft, Play, RefreshCw, Calculator, HelpCircle, Building2, Sparkles } from 'lucide-react';
import { PsychQuestionsStep, PsychQuestion } from '../components/PsychQuestionsStep';
import { ResultView } from '../components/ResultView';
import { RupiahInput } from '../components/RupiahInput';
import { CorporateHRModule } from '../components/CorporateHRModule';
import { DetailedExpenseBreakdownInput, DetailedExpenseBreakdown } from '../components/DetailedExpenseBreakdownInput';

import { calculateKprVsSewa, KprSewaInput } from '../engines/kprSewaEngine';
import { calculateResignVsLanjut, ResignInput } from '../engines/resignEngine';
import { calculateS2VsKerja, S2Input } from '../engines/s2Engine';
import { calculatePindahKota, PindahKotaInput } from '../engines/pindahKotaEngine';
import { calculateFreelanceVsFullTime, FreelanceInput } from '../engines/freelanceEngine';
import { solveKprFloatingRateTippingPoint, solveS2BoostTippingPoint } from '../engines/tippingPointSolver';
import { CITY_DEFAULTS } from '../data/cityDefaults';

interface SimulatorDetailPageProps {
  simulatorId: string;
  setActiveTab: (tab: string) => void;
  onSaveRun: (savedRun: any) => void;
}

export const SimulatorDetailPage: React.FC<SimulatorDetailPageProps> = ({
  simulatorId,
  setActiveTab,
  onSaveRun
}) => {
  const [hasCalculated, setHasCalculated] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showHRModule, setShowHRModule] = useState(false);

  // Realistic Expense Breakdown State
  const [expenseBreakdown, setExpenseBreakdown] = useState<DetailedExpenseBreakdown>({
    food: 2500000,
    housingUtilities: 1200000,
    transport: 1000000,
    lifestyle: 1200000,
    familySendHome: 1000000,
    healthBpjs: 150000
  });

  // 1. KPR vs Sewa State
  const [kprInput, setKprInput] = useState<KprSewaInput>({
    homePrice: 900000000,
    dpPercent: 20,
    interestFixedRate: 0.055,
    fixedYears: 3,
    interestFloatingRate: 0.105,
    tenorYears: 15,
    monthlyRent: 3500000,
    cityCode: 'jakarta',
    investmentReturnRate: 0.07,
    psychRiskTolerance: 3,
    psychMobilityPreference: 2
  });

  // 2. Resign vs Lanjut State
  const [resignInput, setResignInput] = useState<ResignInput>({
    currentSalary: 15000000,
    monthlyExpenses: 8000000,
    liquidSavings: 75000000,
    expectedNewSalary: 18000000,
    monthsToNextJob: 4,
    hasAlternativeIncome: false,
    monthlyAlternativeIncome: 0,
    psychBurnoutScore: 4,
    psychRiskTolerance: 3,
    psychCareerGoal: 'PIVOT'
  });

  // 3. S2 vs Kerja State
  const [s2Input, setS2Input] = useState<S2Input>({
    currentSalary: 12000000,
    s2TuitionTotal: 130000000,
    s2DurationYears: 2,
    isFullTimeS2: true,
    expectedPostGradSalaryBoostPercent: 50,
    workAnnualRaisePercent: 8,
    hasScholarship: false,
    scholarshipCoveragePercent: 0,
    psychAcademicMotivation: 4,
    psychCareerField: 'TECH_BUSINESS'
  });

  // 4. Pindah Kota State
  const [pindahInput, setPindahInput] = useState<PindahKotaInput>({
    currentCityCode: 'bandung',
    targetCityCode: 'jakarta',
    currentSalary: 11000000,
    offeredSalary: 17000000,
    currentMonthlyExpense: 6000000,
    oneTimeRelocationCost: 9000000,
    psychAdaptabilityScore: 3,
    psychFamilySupportScore: 4
  });

  // 5. Freelance vs Fulltime State
  const [freelanceInput, setFreelanceInput] = useState<FreelanceInput>({
    fullTimeSalary: 14000000,
    fullTimeBenefitsValue: 2500000,
    freelanceGrossMonthlyRevenue: 23000000,
    freelanceOperatingCosts: 2000000,
    freelanceHealthInsuranceCost: 1200000,
    incomeVolatilityPercent: 25,
    psychRiskTolerance: 3,
    psychAutonomyNeed: 4
  });

  // Simulator Metadata Definition
  const getSimulatorMeta = () => {
    switch (simulatorId) {
      case 'simulator-kpr-vs-sewa':
        return {
          title: 'KPR vs Sewa 10 Tahun',
          subtitle: 'Simulasi kepemilikan rumah vs sewa tempat tinggal di 5 kota utama.',
          image: '/images/kpr_sewa.png',
          psychQuestions: [
            {
              id: 'psychRiskTolerance',
              label: 'Toleransi Risiko Finansial',
              description: 'Seberapa nyaman Anda dengan gejolak bunga floating KPR di masa depan?',
              minLabel: 'Sangat Menghindari Gejolak',
              maxLabel: 'Siap Mengambil Risiko',
              value: kprInput.psychRiskTolerance
            },
            {
              id: 'psychMobilityPreference',
              label: 'Preferensi Fleksibilitas & Mobilitas',
              description: 'Seberapa besar kemungkinan Anda harus pindah kota dalam 5-10 tahun ke depan?',
              minLabel: 'Pasti Menetap di Kota Ini',
              maxLabel: 'Sangat Fleksibel Pindah',
              value: kprInput.psychMobilityPreference
            }
          ]
        };
      case 'simulator-resign-vs-kerja':
        return {
          title: 'Resign vs Lanjut Kerja',
          subtitle: 'Kalkulasi dana darurat, runway finansial, dan tingkat kejenuhan karir.',
          image: '/images/resign_kerja.png',
          psychQuestions: [
            {
              id: 'psychBurnoutScore',
              label: 'Tingkat Kejenuhan & Stres (Burnout)',
              description: 'Seberapa parah dampak beban kerja saat ini terhadap kesehatan fisik dan mental Anda?',
              minLabel: 'Ringan / Masih Terkendali',
              maxLabel: 'Kritis / Severe Burnout',
              value: resignInput.psychBurnoutScore
            },
            {
              id: 'psychRiskTolerance',
              label: 'Ketahanan Menghadapi Ketidakpastian',
              description: 'Seberapa cemas Anda melihat saldo tabungan berkurang tanpa pemasukan rutin harian?',
              minLabel: 'Cepat Cemas / Butuh Stabilitas',
              maxLabel: 'Toleran & Tetap Tenang',
              value: resignInput.psychRiskTolerance
            }
          ]
        };
      case 'simulator-s2-vs-kerja':
        return {
          title: 'S2 vs Kerja Dulu',
          subtitle: 'Analisis ROI gelar Magister: Lost Opportunity Salary vs Proyeksi Kenaikan Gaji.',
          image: '/images/s2_kerja.png',
          psychQuestions: [
            {
              id: 'psychAcademicMotivation',
              label: 'Motivasi Akademis & Riset',
              description: 'Seberapa tinggi minat Anda terhadap studi teori dan publikasi dibanding kerja praktis?',
              minLabel: 'Murni Demi Karir & Gaji',
              maxLabel: 'Sangat Suka Riset Akademis',
              value: s2Input.psychAcademicMotivation
            }
          ]
        };
      case 'simulator-pindah-kota':
        return {
          title: 'Pindah Kota demi Gaji',
          subtitle: 'Evaluasi Paritas Daya Beli (PPP) dan biaya relokasi antar kota besar Indonesia.',
          image: '/images/pindah_kota.png',
          psychQuestions: [
            {
              id: 'psychAdaptabilityScore',
              label: 'Kemampuan Adaptasi Lingkungan Baru',
              description: 'Seberapa cepat Anda membentuk lingkungan sosial dan gaya hidup baru?',
              minLabel: 'Butuh Waktu Sangat Lama',
              maxLabel: 'Sangat Mudah Adaptasi',
              value: pindahInput.psychAdaptabilityScore
            },
            {
              id: 'psychFamilySupportScore',
              label: 'Dukungan & Kedekatan Keluarga',
              description: 'Seberapa penting kehadiran fisik keluarga di dekat tempat tinggal Anda?',
              minLabel: 'Wajib Dekat Keluarga',
              maxLabel: 'Mandiri / Bebas Relokasi',
              value: pindahInput.psychFamilySupportScore
            }
          ]
        };
      case 'simulator-freelance-vs-fulltime':
      default:
        return {
          title: 'Freelance vs Full-Time',
          subtitle: 'Membandingkan omset kerja mandiri vs gaji + benefit karyawan.',
          image: '/images/freelance.png',
          psychQuestions: [
            {
              id: 'psychAutonomyNeed',
              label: 'Kebutuhan Otonomi & Kebebasan Waktu',
              description: 'Seberapa penting kontrol mandiri atas jam kerja dan tempat kerja bagi Anda?',
              minLabel: 'Nyaman Dengan Jam Kantor',
              maxLabel: 'Wajib Otonomi Penuh',
              value: freelanceInput.psychAutonomyNeed
            },
            {
              id: 'psychRiskTolerance',
              label: 'Ketahanan Menghadapi Invoicing Delay',
              description: 'Seberapa siap Anda menghadapi keterlambatan pembayaran invoice dari klien?',
              minLabel: 'Butuh Gaji Tanggal 25',
              maxLabel: 'Siap Mengatur Arus Kas',
              value: freelanceInput.psychRiskTolerance
            }
          ]
        };
    }
  };

  const meta = getSimulatorMeta();

  const handlePsychQuestionChange = (id: string, val: number) => {
    setIsSaved(false);
    if (simulatorId === 'simulator-kpr-vs-sewa') {
      setKprInput(prev => ({ ...prev, [id]: val }));
    } else if (simulatorId === 'simulator-resign-vs-kerja') {
      setResignInput(prev => ({ ...prev, [id]: val }));
    } else if (simulatorId === 'simulator-s2-vs-kerja') {
      setS2Input(prev => ({ ...prev, [id]: val }));
    } else if (simulatorId === 'simulator-pindah-kota') {
      setPindahInput(prev => ({ ...prev, [id]: val }));
    } else {
      setFreelanceInput(prev => ({ ...prev, [id]: val }));
    }
  };

  // Execution & Calculations
  const renderResults = () => {
    if (simulatorId === 'simulator-kpr-vs-sewa') {
      const res = calculateKprVsSewa(kprInput);
      const tippingPoint = solveKprFloatingRateTippingPoint(kprInput);
      return (
        <ResultView
          simulatorTitle={meta.title}
          recommendation={res.recommendation}
          bottomLineText={res.bottomLineText}
          tradeoffs={res.tradeoffs}
          assumptionsUsed={res.assumptionsUsed}
          metricsSummary={[
            { label: 'Selisih Net Worth (10 Thn)', value: `${res.netWorthDiff10Y > 0 ? '+' : ''}Rp ${(res.netWorthDiff10Y / 1e6).toFixed(1)} Jt`, hint: res.netWorthDiff10Y > 0 ? 'KPR Unggul' : 'Sewa Unggul' },
            { label: 'Cicilan Fixed/Bulan', value: `Rp ${(res.monthlyCicilanFixed / 1e6).toFixed(2)} Jt`, hint: `Masa Fixed ${kprInput.fixedYears} Thn` },
            { label: 'Cicilan Floating/Bulan', value: `Rp ${(res.monthlyCicilanFloating / 1e6).toFixed(2)} Jt`, hint: `Est. Bunga ${(kprInput.interestFloatingRate * 100).toFixed(1)}%` }
          ]}
          tippingPointInsight={tippingPoint}
          isSaved={isSaved}
          onSaveRun={() => {
            onSaveRun({
              simulatorId,
              title: meta.title,
              date: new Date().toLocaleDateString('id-ID'),
              summary: res.bottomLineText,
              recommendation: res.recommendation,
              payload: kprInput
            });
            setIsSaved(true);
          }}
        />
      );
    }

    if (simulatorId === 'simulator-resign-vs-kerja') {
      const res = calculateResignVsLanjut(resignInput);
      return (
        <ResultView
          simulatorTitle={meta.title}
          recommendation={res.recommendation}
          bottomLineText={res.bottomLineText}
          tradeoffs={res.tradeoffs}
          assumptionsUsed={res.assumptionsUsed}
          metricsSummary={[
            { label: 'Kapasitas Runway Finansial', value: `${res.runwayMonths.toFixed(1)} Bulan`, hint: `Target Aman: ${res.safeRunwayThreshold} Bulan` },
            { label: 'Est. Sisa Dana Pasca Search', value: `Rp ${(res.remainingSavingsAfterSearch / 1e6).toFixed(1)} Jt`, hint: `Masa Cari: ${resignInput.monthsToNextJob} Bulan` },
            { label: 'Status Burnout', value: `${resignInput.psychBurnoutScore}/5`, hint: res.burnoutStatusText }
          ]}
          isSaved={isSaved}
          onSaveRun={() => {
            onSaveRun({
              simulatorId,
              title: meta.title,
              date: new Date().toLocaleDateString('id-ID'),
              summary: res.bottomLineText,
              recommendation: res.recommendation,
              payload: resignInput
            });
            setIsSaved(true);
          }}
        />
      );
    }

    if (simulatorId === 'simulator-s2-vs-kerja') {
      const res = calculateS2VsKerja(s2Input);
      const tippingPoint = solveS2BoostTippingPoint(s2Input);
      return (
        <ResultView
          simulatorTitle={meta.title}
          recommendation={res.recommendation}
          bottomLineText={res.bottomLineText}
          tradeoffs={res.tradeoffs}
          assumptionsUsed={res.assumptionsUsed}
          metricsSummary={[
            { label: 'Payback Period S2', value: `${res.paybackPeriodYears.toFixed(1)} Tahun`, hint: 'Waktu Impas' },
            { label: 'Total Investasi Nyata', value: `Rp ${(res.totalS2InvestmentCost / 1e6).toFixed(0)} Jt`, hint: 'Tuition + Lost Salary' },
            { label: 'Kekayaan 5 Thn (S2 vs Kerja)', value: `${res.netIncome5YS2 >= res.netIncome5YWorkOnly ? '+' : ''}Rp ${((res.netIncome5YS2 - res.netIncome5YWorkOnly) / 1e6).toFixed(1)} Jt` }
          ]}
          tippingPointInsight={tippingPoint}
          isSaved={isSaved}
          onSaveRun={() => {
            onSaveRun({
              simulatorId,
              title: meta.title,
              date: new Date().toLocaleDateString('id-ID'),
              summary: res.bottomLineText,
              recommendation: res.recommendation,
              payload: s2Input
            });
            setIsSaved(true);
          }}
        />
      );
    }

    if (simulatorId === 'simulator-pindah-kota') {
      const res = calculatePindahKota(pindahInput);
      return (
        <ResultView
          simulatorTitle={meta.title}
          recommendation={res.recommendation}
          bottomLineText={res.bottomLineText}
          tradeoffs={res.tradeoffs}
          assumptionsUsed={res.assumptionsUsed}
          metricsSummary={[
            { label: 'Tambahan Tabungan Bersih', value: `${res.netSavingsDiffMonthly > 0 ? '+' : ''}Rp ${(res.netSavingsDiffMonthly / 1e6).toFixed(1)} Jt/Bln`, hint: 'Pasca Penyesuaian Biaya' },
            { label: 'Kenaikan Gaji Nominal', value: `+${res.nominalSalaryIncreasePercent.toFixed(0)}%`, hint: `Rp ${(pindahInput.offeredSalary / 1e6).toFixed(1)} Jt` },
            { label: 'Kenaikan Daya Beli Riil', value: `+${res.realPurchasingPowerIncreasePercent.toFixed(1)}%`, hint: 'Disesuaikan Indeks Kota' }
          ]}
          isSaved={isSaved}
          onSaveRun={() => {
            onSaveRun({
              simulatorId,
              title: meta.title,
              date: new Date().toLocaleDateString('id-ID'),
              summary: res.bottomLineText,
              recommendation: res.recommendation,
              payload: pindahInput
            });
            setIsSaved(true);
          }}
        />
      );
    }

    // Freelance vs Fulltime
    const res = calculateFreelanceVsFullTime(freelanceInput);
    return (
      <ResultView
        simulatorTitle={meta.title}
        recommendation={res.recommendation}
        bottomLineText={res.bottomLineText}
        tradeoffs={res.tradeoffs}
        assumptionsUsed={res.assumptionsUsed}
        metricsSummary={[
          { label: 'Hasil Bersih Risikoterdistribusi', value: `Rp ${(res.freelanceRiskAdjustedIncome / 1e6).toFixed(1)} Jt/Bln`, hint: 'Pasca Diskon Volatilitas' },
          { label: 'Gaji + Benefit Fulltime', value: `Rp ${(res.fullTimeTotalValueMonthly / 1e6).toFixed(1)} Jt/Bln`, hint: 'Termasuk Nilai THR' },
          { label: 'Selisih Pendapatan Riil', value: `${res.netIncomeDifferenceMonthly > 0 ? '+' : ''}Rp ${(res.netIncomeDifferenceMonthly / 1e6).toFixed(1)} Jt/Bln` }
        ]}
        isSaved={isSaved}
        onSaveRun={() => {
          onSaveRun({
            simulatorId,
            title: meta.title,
            date: new Date().toLocaleDateString('id-ID'),
            summary: res.bottomLineText,
            recommendation: res.recommendation,
            payload: freelanceInput
          });
          setIsSaved(true);
        }}
      />
    );
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem' }}>
      
      {/* Top Banner Header with Generated Photography */}
      <div className="double-bezel">
        <div className="bezel-inner" style={{ padding: '0', overflow: 'hidden', position: 'relative' }}>
          <div style={{ height: '220px', width: '100%', position: 'relative' }}>
            <img
              src={meta.image}
              alt={meta.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.4) 60%, rgba(9, 13, 22, 0.1) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '1.5rem 2rem'
            }}>
              <div>
                <button
                  onClick={() => setActiveTab('hub')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(8px)',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px'
                  }}
                >
                  <ArrowLeft size={14} /> Kembali ke Hub
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', fontWeight: 800, color: '#ffffff', lineHeight: 1.15 }}>
                    {meta.title}
                  </h1>
                  <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginTop: '0.2rem' }}>
                    {meta.subtitle}
                  </p>
                </div>

                {(simulatorId === 'simulator-pindah-kota' || simulatorId === 'simulator-resign-vs-kerja') && (
                  <button
                    onClick={() => setShowHRModule(!showHRModule)}
                    className="btn-secondary"
                    style={{
                      backgroundColor: showHRModule ? '#ffffff' : 'rgba(255,255,255,0.15)',
                      color: showHRModule ? '#0f172a' : '#ffffff',
                      border: '1px solid rgba(255,255,255,0.3)',
                      backdropFilter: 'blur(8px)',
                      fontSize: '0.825rem',
                      padding: '0.5rem 1.1rem'
                    }}
                  >
                    <Building2 size={16} />
                    <span>{showHRModule ? 'Tutup Modul HR' : 'Modul Corporate HR'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CORPORATE B2B HR SUITE MODULE */}
      {showHRModule && (
        <CorporateHRModule
          onGenerateCorporateMemo={() => setHasCalculated(true)}
        />
      )}

      {/* PARAMETRIC INPUT FORM - DOUBLE BEZEL */}
      <div className="double-bezel">
        <div className="bezel-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.75rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--accent-indigo-subtle)', color: 'var(--accent-indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calculator size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>
                Parameter Finansial Utama
              </h2>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '2px' }}>
                Masukkan data kondisi riil Anda di bawah ini
              </p>
            </div>
          </div>

          {/* DETAILED REALISTIC EXPENSE BREAKDOWN INPUT COMPONENT */}
          <DetailedExpenseBreakdownInput
            cityCode={simulatorId === 'simulator-kpr-vs-sewa' ? kprInput.cityCode : (simulatorId === 'simulator-pindah-kota' ? pindahInput.currentCityCode : 'jakarta')}
            value={expenseBreakdown}
            onChange={(newBreakdown, newTotal) => {
              setExpenseBreakdown(newBreakdown);
              setIsSaved(false);
              if (simulatorId === 'simulator-resign-vs-kerja') {
                setResignInput(prev => ({ ...prev, monthlyExpenses: newTotal }));
              } else if (simulatorId === 'simulator-pindah-kota') {
                setPindahInput(prev => ({ ...prev, currentMonthlyExpense: newTotal }));
              }
            }}
          />

          {/* 1. KPR VS SEWA FORM */}
          {simulatorId === 'simulator-kpr-vs-sewa' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Kota Lokasi Properti</label>
                <select 
                  className="form-select"
                  value={kprInput.cityCode}
                  onChange={(e) => setKprInput({ ...kprInput, cityCode: e.target.value })}
                >
                  {Object.values(CITY_DEFAULTS).map(c => (
                    <option key={c.cityCode} value={c.cityCode}>{c.cityName} ({c.province})</option>
                  ))}
                </select>
              </div>

              <RupiahInput
                label="Harga Rumah Incaran"
                value={kprInput.homePrice}
                onChange={(val) => setKprInput({ ...kprInput, homePrice: val })}
                step={50000000}
              />

              <div className="form-group">
                <label className="form-label">Persentase Uang Muka (DP %)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  min={5} 
                  max={50} 
                  value={kprInput.dpPercent}
                  onChange={(e) => setKprInput({ ...kprInput, dpPercent: parseFloat(e.target.value) || 0 })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tenor KPR (Tahun)</label>
                <select 
                  className="form-select" 
                  value={kprInput.tenorYears}
                  onChange={(e) => setKprInput({ ...kprInput, tenorYears: parseInt(e.target.value, 10) })}
                >
                  <option value={10}>10 Tahun</option>
                  <option value={15}>15 Tahun</option>
                  <option value={20}>20 Tahun</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Masa Bunga Fixed & Rate Fixed</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <select 
                    className="form-select" 
                    style={{ width: '45%' }}
                    value={kprInput.fixedYears}
                    onChange={(e) => setKprInput({ ...kprInput, fixedYears: parseInt(e.target.value, 10) })}
                  >
                    <option value={1}>1 Thn</option>
                    <option value={3}>3 Thn</option>
                    <option value={5}>5 Thn</option>
                  </select>
                  <input 
                    type="number" 
                    className="form-input" 
                    step={0.1}
                    placeholder="5.5%"
                    value={(kprInput.interestFixedRate * 100).toFixed(1)}
                    onChange={(e) => setKprInput({ ...kprInput, interestFixedRate: (parseFloat(e.target.value) || 0) / 100 })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Perkiraan Bunga Floating (%)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  step={0.5} 
                  value={(kprInput.interestFloatingRate * 100).toFixed(1)}
                  onChange={(e) => setKprInput({ ...kprInput, interestFloatingRate: (parseFloat(e.target.value) || 0) / 100 })}
                />
              </div>

              <RupiahInput
                label="Sewa Rumah Setara (Per Bulan)"
                value={kprInput.monthlyRent}
                onChange={(val) => setKprInput({ ...kprInput, monthlyRent: val })}
                step={500000}
              />

              <div className="form-group">
                <label className="form-label">Return Investasi Modal DP (%/thn)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  step={0.5} 
                  value={(kprInput.investmentReturnRate * 100).toFixed(1)}
                  onChange={(e) => setKprInput({ ...kprInput, investmentReturnRate: (parseFloat(e.target.value) || 0) / 100 })}
                />
              </div>
            </div>
          )}

          {/* 2. RESIGN VS KERJA FORM */}
          {simulatorId === 'simulator-resign-vs-kerja' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              <RupiahInput
                label="Gaji Saat Ini (Per Bulan)"
                value={resignInput.currentSalary}
                onChange={(val) => setResignInput({ ...resignInput, currentSalary: val })}
                step={1000000}
              />

              <RupiahInput
                label="Pengeluaran Minimal Bulanan"
                value={resignInput.monthlyExpenses}
                onChange={(val) => setResignInput({ ...resignInput, monthlyExpenses: val })}
                step={500000}
              />

              <RupiahInput
                label="Total Tabungan Cair / Dana Resign"
                value={resignInput.liquidSavings}
                onChange={(val) => setResignInput({ ...resignInput, liquidSavings: val })}
                step={5000000}
              />

              <div className="form-group">
                <label className="form-label">Estimasi Waktu Cari Kerja (Bulan)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  min={1} 
                  max={12}
                  value={resignInput.monthsToNextJob}
                  onChange={(e) => setResignInput({ ...resignInput, monthsToNextJob: parseInt(e.target.value, 10) || 1 })}
                />
              </div>

              <RupiahInput
                label="Penghasilan Sampingan / Freelance"
                value={resignInput.monthlyAlternativeIncome}
                onChange={(val) => setResignInput({ 
                  ...resignInput, 
                  monthlyAlternativeIncome: val,
                  hasAlternativeIncome: val > 0
                })}
                step={500000}
              />
            </div>
          )}

          {/* 3. S2 VS KERJA FORM */}
          {simulatorId === 'simulator-s2-vs-kerja' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              <RupiahInput
                label="Gaji Kerja Saat Ini (Per Bulan)"
                value={s2Input.currentSalary}
                onChange={(val) => setS2Input({ ...s2Input, currentSalary: val })}
                step={1000000}
              />

              <RupiahInput
                label="Total Uang Kuliah S2 / Tuition"
                value={s2Input.s2TuitionTotal}
                onChange={(val) => setS2Input({ ...s2Input, s2TuitionTotal: val })}
                step={10000000}
              />

              <div className="form-group">
                <label className="form-label">Mode Staf & Durasi S2</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <select 
                    className="form-select" 
                    style={{ width: '55%' }}
                    value={s2Input.isFullTimeS2 ? 'full' : 'part'}
                    onChange={(e) => setS2Input({ ...s2Input, isFullTimeS2: e.target.value === 'full' })}
                  >
                    <option value="full">Full-Time (Resign)</option>
                    <option value="part">Eksekutif (Sambil Kerja)</option>
                  </select>
                  <select 
                    className="form-select" 
                    style={{ width: '45%' }}
                    value={s2Input.s2DurationYears}
                    onChange={(e) => setS2Input({ ...s2Input, s2DurationYears: parseFloat(e.target.value) })}
                  >
                    <option value={1.5}>1.5 Tahun</option>
                    <option value={2}>2.0 Tahun</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Target Kenaikan Gaji Pasca S2 (%)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  step={5}
                  value={s2Input.expectedPostGradSalaryBoostPercent}
                  onChange={(e) => setS2Input({ ...s2Input, expectedPostGradSalaryBoostPercent: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </div>
          )}

          {/* 4. PINDAH KOTA FORM */}
          {simulatorId === 'simulator-pindah-kota' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Kota Asal Saat Ini</label>
                <select 
                  className="form-select"
                  value={pindahInput.currentCityCode}
                  onChange={(e) => setPindahInput({ ...pindahInput, currentCityCode: e.target.value })}
                >
                  {Object.values(CITY_DEFAULTS).map(c => (
                    <option key={c.cityCode} value={c.cityCode}>{c.cityName}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Kota Tujuan Relokasi</label>
                <select 
                  className="form-select"
                  value={pindahInput.targetCityCode}
                  onChange={(e) => setPindahInput({ ...pindahInput, targetCityCode: e.target.value })}
                >
                  {Object.values(CITY_DEFAULTS).map(c => (
                    <option key={c.cityCode} value={c.cityCode}>{c.cityName}</option>
                  ))}
                </select>
              </div>

              <RupiahInput
                label="Gaji Saat Ini di Kota Asal"
                value={pindahInput.currentSalary}
                onChange={(val) => setPindahInput({ ...pindahInput, currentSalary: val })}
                step={1000000}
              />

              <RupiahInput
                label="Tawaran Gaji di Kota Tujuan"
                value={pindahInput.offeredSalary}
                onChange={(val) => setPindahInput({ ...pindahInput, offeredSalary: val })}
                step={1000000}
              />

              <RupiahInput
                label="Biaya Relokasi Satu Kali"
                value={pindahInput.oneTimeRelocationCost}
                onChange={(val) => setPindahInput({ ...pindahInput, oneTimeRelocationCost: val })}
                step={1000000}
              />
            </div>
          )}

          {/* 5. FREELANCE FORM */}
          {simulatorId === 'simulator-freelance-vs-fulltime' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              <RupiahInput
                label="Gaji Pokok Karyawan (Per Bulan)"
                value={freelanceInput.fullTimeSalary}
                onChange={(val) => setFreelanceInput({ ...freelanceInput, fullTimeSalary: val })}
                step={1000000}
              />

              <RupiahInput
                label="Nilai Tunjangan/THR Bulanan"
                value={freelanceInput.fullTimeBenefitsValue}
                onChange={(val) => setFreelanceInput({ ...freelanceInput, fullTimeBenefitsValue: val })}
                step={500000}
              />

              <RupiahInput
                label="Estimasi Omset Freelance (Per Bulan)"
                value={freelanceInput.freelanceGrossMonthlyRevenue}
                onChange={(val) => setFreelanceInput({ ...freelanceInput, freelanceGrossMonthlyRevenue: val })}
                step={2000000}
              />

              <RupiahInput
                label="Biaya Operasional Tools/Wifi"
                value={freelanceInput.freelanceOperatingCosts}
                onChange={(val) => setFreelanceInput({ ...freelanceInput, freelanceOperatingCosts: val })}
                step={500000}
              />

              <RupiahInput
                label="Alokasi BPJS & Asuransi Mandiri"
                value={freelanceInput.freelanceHealthInsuranceCost}
                onChange={(val) => setFreelanceInput({ ...freelanceInput, freelanceHealthInsuranceCost: val })}
                step={200000}
              />
            </div>
          )}
        </div>
      </div>

      {/* PSYCHOLOGICAL QUESTIONS LAYER STEP */}
      <PsychQuestionsStep
        questions={meta.psychQuestions}
        onQuestionChange={handlePsychQuestionChange}
      />

      {/* CALCULATE CTA */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button
          onClick={() => {
            setHasCalculated(true);
            setIsSaved(false);
          }}
          className="btn-primary"
          style={{ padding: '0.95rem 2.5rem', fontSize: '1.05rem' }}
        >
          <span>Jalankan Simulasi Averis</span>
          <div className="btn-icon-circle">
            <Play size={16} />
          </div>
        </button>
      </div>

      {/* 3-LAYER OUTPUT PRESENTATION */}
      {hasCalculated && (
        <div style={{ marginTop: '1.5rem' }}>
          {renderResults()}
        </div>
      )}
    </div>
  );
};
