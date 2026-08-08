import React from 'react';
import { ShieldCheck, Database, BookOpen, Cpu, CheckCircle2, Scale } from 'lucide-react';
import { SOURCES_REGISTRY } from '../data/sourcesRegistry';
import { CITY_DEFAULTS } from '../data/cityDefaults';

export const MethodologyPage: React.FC = () => {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3rem', paddingTop: '1rem', maxWidth: '1020px', margin: '0 auto' }}>
      
      {/* Header */}
      <div>
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--accent-indigo)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Metodologi & Data Engine
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginTop: '0.3rem', color: 'var(--text-main)' }}>
          Dokumentasi Metodologi & Sumber Data
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: 1.65 }}>
          Averis menganut prinsip transparansi radikal. Setiap simulasi mengombinasikan model statistik kuantitatif, indeks harga daerah resmi BPS & BI, dan pembobotan psikologis terstruktur.
        </p>
      </div>

      {/* CORE PILLARS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
        <div className="double-bezel">
          <div className="bezel-inner">
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: 'var(--accent-indigo-subtle)',
              color: 'var(--accent-indigo)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem'
            }}>
              <Database size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>Baseline Data Daerah Resmi</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Data inflasi daerah, kenaikan sewa, dan apresiasi harga properti tidak menggunakan tebakan kasar, tetapi mengacu laporan BPS & BI per kota.
            </p>
          </div>
        </div>

        <div className="double-bezel">
          <div className="bezel-inner">
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: 'var(--accent-emerald-subtle)',
              color: 'var(--accent-emerald)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem'
            }}>
              <Scale size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>Sensitivitas Tipping Points</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Menghitung batas kritis (tipping point) di mana kesimpulan finansial dapat berbalik jika suku bunga floating KPR atau gaji bergeser.
            </p>
          </div>
        </div>

        <div className="double-bezel">
          <div className="bezel-inner">
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: 'var(--accent-amber-subtle)',
              color: 'var(--accent-amber)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem'
            }}>
              <Cpu size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>Static-First & Privacy</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Logika kalkulasi dieksekusi 100% lokal di perambah web Anda. Data finansial pribadi Anda tidak diunggah ke server mana pun.
            </p>
          </div>
        </div>
      </div>

      {/* CITY BENCHMARK DATASET TABLE - DOUBLE BEZEL */}
      <div className="double-bezel">
        <div className="bezel-inner">
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
            Benchmark Baseline 5 Kota Utama (BPS & BI Data)
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Parameter statistik acuan yang digunakan dalam kalkulasi simulator properti, relokasi, dan pengeluaran.
          </p>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-subtle)', backgroundColor: 'var(--bg-primary)' }}>
                  <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Kota</th>
                  <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Inflasi Tahunan</th>
                  <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Apresiasi Rumah</th>
                  <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Kenaikan Sewa</th>
                  <th style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>Indeks Biaya (vs JKT 100)</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(CITY_DEFAULTS).map((city) => (
                  <tr key={city.cityCode} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>{city.cityName}</td>
                    <td className="mono" style={{ padding: '0.85rem 1rem' }}>{(city.inflationRate * 100).toFixed(1)}%</td>
                    <td className="mono" style={{ padding: '0.85rem 1rem' }}>{(city.homePriceGrowthRate * 100).toFixed(1)}%</td>
                    <td className="mono" style={{ padding: '0.85rem 1rem' }}>{(city.rentGrowthRate * 100).toFixed(1)}%</td>
                    <td className="mono" style={{ padding: '0.85rem 1rem' }}>{city.costOfLivingIndex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* OFFICIAL SOURCES CITATION REGISTRY */}
      <div className="double-bezel">
        <div className="bezel-inner">
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--text-main)' }}>
            Registry Sitasi & Sumber Data Resmi
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {SOURCES_REGISTRY.map((src) => (
              <div key={src.id} style={{
                padding: '1.35rem',
                backgroundColor: 'var(--bg-primary)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-subtle)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)' }}>{src.title}</h4>
                  <span className="badge badge-indigo">{src.sourceType}</span>
                </div>
                <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Penerbit: <span style={{ color: 'var(--text-main)' }}>{src.publisher}</span> | Cakupan: {src.coverageScope}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {src.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
