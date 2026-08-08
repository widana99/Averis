import React, { useState } from 'react';
import { Home, Briefcase, GraduationCap, MapPin, Zap, ArrowRight, Filter, Sparkles } from 'lucide-react';

interface SimulatorHubPageProps {
  setActiveTab: (tab: string) => void;
}

export const SimulatorHubPage: React.FC<SimulatorHubPageProps> = ({ setActiveTab }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const simulators = [
    {
      id: 'simulator-kpr-vs-sewa',
      title: 'KPR vs Sewa 10 Tahun',
      category: 'PROPERTI',
      categoryLabel: 'Properti & Hunian',
      icon: Home,
      image: '/images/kpr_sewa.png',
      tag: 'Bunga Fixed/Floating + Net Worth',
      description: 'Menghitung opportunity cost DP, kenaikan sewa 5 kota besar, dan proyeksi nilai bersih properti 10 tahun.'
    },
    {
      id: 'simulator-resign-vs-kerja',
      title: 'Resign vs Lanjut Kerja',
      category: 'KARIR',
      categoryLabel: 'Karir & Mental',
      icon: Briefcase,
      image: '/images/resign_kerja.png',
      tag: 'Runway Dana Darurat + Burnout',
      description: 'Menganalisis ketahanan modal cair berdasarkan tingkat burnout, estimasi waktu pencarian kerja, dan biaya mandiri.'
    },
    {
      id: 'simulator-s2-vs-kerja',
      title: 'S2 vs Kerja Dulu',
      category: 'PENDIDIKAN',
      categoryLabel: 'Pendidikan',
      icon: GraduationCap,
      image: '/images/s2_kerja.png',
      tag: 'Lost Salary + Post-Grad ROI',
      description: 'Menghitung modal riil S2 (tuition + lost opportunity salary) vs proyeksi lonjakan gaji pasca magister.'
    },
    {
      id: 'simulator-pindah-kota',
      title: 'Pindah Kota demi Gaji',
      category: 'RELOKASI',
      categoryLabel: 'Mobilitas Kota',
      icon: MapPin,
      image: '/images/pindah_kota.png',
      tag: 'Paritas Biaya Hidup (PPP)',
      description: 'Perbandingan daya beli bersih saat pindah antar Jakarta, Bandung, Surabaya, Medan, Makassar.'
    },
    {
      id: 'simulator-freelance-vs-fulltime',
      title: 'Freelance vs Full-Time',
      category: 'KARIR',
      categoryLabel: 'Kerja Mandiri',
      icon: Zap,
      image: '/images/freelance.png',
      tag: 'Diskon Volatilitas Arus Kas',
      description: 'Evaluasi omset freelance pasca BPJS mandiri, hilangnya THR/bonus, dan risiko gejolak invoice.'
    }
  ];

  const filteredSimulators = selectedCategory === 'ALL' ? 
    simulators : simulators.filter(s => s.category === selectedCategory);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', paddingTop: '1rem' }}>
      
      {/* Header */}
      <div>
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--accent-indigo)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Decision Directory
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginTop: '0.3rem', color: 'var(--text-main)' }}>
          Katalog Decision Simulator
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '65ch' }}>
          Pilih model simulasi yang dirancang khusus untuk memetakan risiko finansial dan psikologis sebelum Anda mengambil langkah besar.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.825rem', color: 'var(--text-light)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', marginRight: '0.4rem' }}>
          <Filter size={15} /> Kategori:
        </span>
        {[
          { id: 'ALL', label: 'Semua Simulator' },
          { id: 'PROPERTI', label: 'Properti & Hunian' },
          { id: 'KARIR', label: 'Karir & Pekerjaan' },
          { id: 'PENDIDIKAN', label: 'Pendidikan' },
          { id: 'RELOKASI', label: 'Mobilitas Kota' }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            style={{
              padding: '0.5rem 1.1rem',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '0.85rem',
              backgroundColor: selectedCategory === cat.id ? 'var(--accent-indigo)' : 'var(--bg-surface)',
              color: selectedCategory === cat.id ? '#ffffff' : 'var(--text-muted)',
              border: `1px solid ${selectedCategory === cat.id ? 'var(--accent-indigo)' : 'var(--border-subtle)'}`,
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: selectedCategory === cat.id ? '0 4px 12px rgba(15,23,42,0.15)' : 'none'
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* B2B CORPORATE HR BANNER - DOUBLE BEZEL */}
      <div className="double-bezel" style={{ backgroundColor: '#090d16', border: '1px solid #1e293b' }}>
        <div className="bezel-inner" style={{ backgroundColor: '#0f172a', color: '#ffffff', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ maxWidth: '650px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#93c5fd', border: '1px solid rgba(255,255,255,0.2)' }}>
                  <Sparkles size={13} /> Corporate Suite
                </span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>B2B COLA & Relocation Module</span>
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Kalkulator Mutasi Karyawan & Penyesuaian Gaji
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                Modul resmi HR untuk mengkalkulasi kompensasi relokasi antar-kota berdasarkan paritas daya beli (PPP) BPS & BI.
              </p>
            </div>

            <button
              onClick={() => setActiveTab('simulator-pindah-kota')}
              className="btn-primary"
              style={{ backgroundColor: '#ffffff', color: '#0f172a', fontWeight: 700, padding: '0.75rem 1.5rem' }}
            >
              <span>Buka Modul HR</span>
              <div className="btn-icon-circle" style={{ backgroundColor: '#f1f5f9', color: '#0f172a' }}>
                <ArrowRight size={15} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Simulators */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem' }}>
        {filteredSimulators.map((sim) => {
          return (
            <div 
              key={sim.id}
              onClick={() => setActiveTab(sim.id)}
              className="card card-interactive"
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: 0,
                borderRadius: 'var(--radius-lg)'
              }}
            >
              {/* Image Banner */}
              <div style={{ height: '180px', width: '100%', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={sim.image}
                  alt={sim.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                  className="sim-card-img"
                />
                <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem' }}>
                  <span className="badge badge-indigo" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
                    {sim.categoryLabel}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.35rem', color: 'var(--text-main)' }}>
                    {sim.title}
                  </h3>
                  <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.75rem' }}>
                    {sim.tag}
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {sim.description}
                  </p>
                </div>

                <div style={{
                  marginTop: '1.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: 'var(--text-main)'
                }}>
                  <span>Jalankan Simulasi</span>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <ArrowRight size={15} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .card-interactive:hover .sim-card-img {
          transform: scale(1.06);
        }
      `}</style>

    </div>
  );
};
