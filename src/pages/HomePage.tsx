import React from 'react';
import { 
  ArrowRight, 
  Home, 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Zap, 
  ShieldCheck, 
  Scale, 
  ChevronRight,
  PhoneCall,
  Play,
  CheckCircle2,
  Shield,
  TrendingUp,
  Sliders,
  Database
} from 'lucide-react';

interface HomePageProps {
  setActiveTab: (tab: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setActiveTab }) => {
  const showcaseSimulators = [
    {
      id: 'simulator-kpr-vs-sewa',
      title: 'KPR vs Sewa 10 Tahun',
      subtitle: 'Opportunity Cost DP & Growth Rate',
      image: '/images/kpr_sewa.png',
      description: 'Menghitung opportunity cost DP, bunga floating pasca 3-5 thn, dan net worth 10 thn.'
    },
    {
      id: 'simulator-resign-vs-kerja',
      title: 'Resign vs Lanjut Kerja',
      subtitle: 'Runway Dana Darurat & Burnout',
      image: '/images/resign_kerja.png',
      description: 'Menghitung ketahanan finansial berdasarkan tingkat burnout dan ekspektasi job search.'
    },
    {
      id: 'simulator-s2-vs-kerja',
      title: 'S2 vs Kerja Dulu',
      subtitle: 'Lost Salary + Post-Grad ROI',
      image: '/images/s2_kerja.png',
      description: 'Menganalisis total modal (tuition + lost salary) vs kenaikan gaji magister dalam 5 thn.'
    },
    {
      id: 'simulator-pindah-kota',
      title: 'Pindah Kota demi Gaji',
      subtitle: 'Paritas Biaya Hidup (PPP BPS)',
      image: '/images/pindah_kota.png',
      description: 'Simulasi daya beli riil dan sisa tabungan bersih saat pindah antar 5 kota utama.'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem', marginTop: '-1.5rem' }}>
      
      {/* 1. HERO SECTION - DEWATT REFERENCE ARCHETYPE */}
      <section
        style={{
          position: 'relative',
          backgroundColor: '#0b1329',
          color: '#ffffff',
          borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
          overflow: 'hidden',
          padding: '4.5rem 0 5rem 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          marginTop: '-1.5rem'
        }}
      >
        {/* Background Image Layer with Dark Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/images/hero.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.22,
            filter: 'brightness(0.7)'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3rem',
              alignItems: 'center'
            }}
          >
            {/* Left Content */}
            <div>
              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 4.5vw, 3.75rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  lineHeight: 1.1,
                  letterSpacing: '-0.035em',
                  marginBottom: '1.25rem'
                }}
              >
                Your Trusted <br />
                <span className="highlight-gold">Financial Decision Experts</span>
              </h1>

              <p
                style={{
                  fontSize: '1.05rem',
                  color: '#cbd5e1',
                  lineHeight: 1.65,
                  marginBottom: '2.25rem',
                  maxWidth: '56ch'
                }}
              >
                Simulasi keputusan finansial dan hidup berbasis data riil Indonesia (BPS & BI). Bandingkan KPR vs Sewa, Resign, S2, Pindah Kota, dan Freelance secara rasional.
              </p>

              {/* Action Buttons Row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '3rem' }}>
                <button
                  onClick={() => setActiveTab('hub')}
                  className="btn-gold"
                >
                  <span>Learn More</span>
                  <ArrowRight size={18} />
                </button>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.75rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <PhoneCall size={18} color="var(--accent-gold)" />
                  <div style={{ fontSize: '0.85rem', lineHeight: 1.2 }}>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8', textTransform: 'uppercase' }}>Call Us</div>
                    <div style={{ fontWeight: 800, color: '#ffffff' }}>0761-8523-398</div>
                  </div>
                </div>
              </div>

              {/* Counter Stats Row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3rem',
                  paddingTop: '1.75rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)'
                }}
              >
                <div>
                  <div className="mono" style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                    5.9k<span style={{ color: 'var(--accent-gold)' }}>+</span>
                  </div>
                  <div style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.3rem', fontWeight: 600 }}>
                    Decision Runs Completed
                  </div>
                </div>

                <div>
                  <div className="mono" style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                    1,200<span style={{ color: 'var(--accent-gold)' }}>+</span>
                  </div>
                  <div style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.3rem', fontWeight: 600 }}>
                    Scenarios Modeled
                  </div>
                </div>
              </div>
            </div>

            {/* Right Video / Interactive Card Overlay */}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '460px',
                  backgroundColor: '#111c38',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                  position: 'relative'
                }}
              >
                <div style={{ position: 'relative', height: '240px', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1.25rem' }}>
                  <img
                    src="/images/about_lab.png"
                    alt="Process Video Preview"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    onClick={() => setActiveTab('methodology')}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: 'rgba(11, 19, 41, 0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--accent-gold)',
                        color: '#0b1329',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 30px rgba(245, 158, 11, 0.6)',
                        transition: 'transform 0.2s ease'
                      }}
                    >
                      <Play size={28} fill="#0b1329" style={{ marginLeft: '4px' }} />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '0.35rem' }}>
                    See Our Process in Action
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                    Mekanisme simulasi 3-layer Averis menggabungkan data BPS, indeks suku bunga BI, dan evaluasi beban mental.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR DARK FEATURE CARDS ROW (DEWATT REFERENCE ARCHETYPE) */}
      <section className="container" style={{ marginTop: '-3rem', position: 'relative', zIndex: 10 }}>
        <div
          className="four-cards-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem'
          }}
        >
          {/* Card 1 */}
          <div className="dark-feature-card">
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <Shield size={26} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem' }}>
              Safe Data Always
            </h3>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', lineHeight: 1.5 }}>
              Guaranteed safety & privacy. 100% calculation runs locally in your browser.
            </p>
          </div>

          {/* Card 2 */}
          <div className="dark-feature-card">
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <Database size={26} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem' }}>
              Reliable Energy Supply
            </h3>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', lineHeight: 1.5 }}>
              Stable power flow of official BPS inflation & BI interest rate benchmarks.
            </p>
          </div>

          {/* Card 3 */}
          <div className="dark-feature-card">
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <Sliders size={26} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem' }}>
              Expert Decision Solutions
            </h3>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', lineHeight: 1.5 }}>
              Quick, precise fixes for complex financial & career life dilemmas.
            </p>
          </div>

          {/* Card 4 */}
          <div className="dark-feature-card">
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <TrendingUp size={26} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.5rem' }}>
              Long-Term Savings
            </h3>
            <p style={{ fontSize: '0.825rem', color: '#94a3b8', lineHeight: 1.5 }}>
              Durable decision modeling reduces costly future financial mistakes.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT / VALUE PROP SECTION (STAGGERED IMAGE SPLIT ROW) */}
      <section className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center'
          }}
        >
          {/* Staggered Overlapping Photo Left */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                width: '85%',
                height: '400px',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              <img
                src="/images/hero.png"
                alt="Decision Lab Team"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Overlapping Secondary Card */}
            <div
              style={{
                position: 'absolute',
                bottom: '-2rem',
                left: '-1rem',
                width: '220px',
                height: '200px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '4px solid #ffffff',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              <img
                src="/images/about_lab.png"
                alt="Analysts at work"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Gold Experience Badge Badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                right: '1rem',
                backgroundColor: 'var(--accent-gold)',
                color: '#0b1329',
                padding: '1.25rem 1.5rem',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-gold)',
                fontWeight: 900,
                textAlign: 'center',
                lineHeight: 1.1
              }}
            >
              <div style={{ fontSize: '2.2rem', fontFamily: 'var(--font-heading)' }}>10+</div>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>
                Tahun Data BPS & BI
              </div>
            </div>
          </div>

          {/* Content Right */}
          <div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--text-main)',
                lineHeight: 1.15,
                marginBottom: '1.25rem'
              }}
            >
              Powering Lives With <br />
              <span className="highlight-gold">Trusted Expertise</span>
            </h2>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '2rem' }}>
              Averis lahir dari kebutuhan akan transparansi rasional saat menghadapi persimpangan hidup. Kami memadukan formula kuantitatif dengan kuesioner beban mental terstruktur.
            </p>

            {/* Vision & Mission Row */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.25rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    backgroundColor: '#0b1329',
                    color: 'var(--accent-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                    Our Vision
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    Membantu masyarakat Indonesia mengambil keputusan besar dengan kejelasan data murni tanpa distorsi iklan.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    backgroundColor: '#0b1329',
                    color: 'var(--accent-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Scale size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                    Our Mission
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    Menyediakan simulator keputusan gratis, independen, dan transparan yang dapat diakses oleh siapa saja.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('methodology')}
              className="btn-gold"
            >
              <span>Read More</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. POWER PROJECTS DESIGNED WITH PRECISION (4 SHOWCASE IMAGE CARDS ROW) */}
      <section className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.15 }}>
              Power Decisions Designed <br />
              <span className="highlight-gold">With Precision.</span>
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('hub')}
            className="btn-gold"
            style={{ padding: '0.75rem 1.5rem', fontSize: '0.875rem' }}
          >
            <span>More Projects</span>
            <ChevronRight size={18} />
          </button>
        </div>

        {/* 4 Cards Grid Row */}
        <div
          className="four-cards-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem'
          }}
        >
          {showcaseSimulators.map((sim) => (
            <div
              key={sim.id}
              onClick={() => setActiveTab(sim.id)}
              className="showcase-image-card"
            >
              <img src={sim.image} alt={sim.title} />
              <div className="card-overlay">
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, marginBottom: '0.2rem' }}>
                  {sim.subtitle}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '0.4rem', lineHeight: 1.25 }}>
                  {sim.title}
                </h3>
                <p style={{ fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.4 }}>
                  {sim.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BOTTOM CTA BANNER (DEWATT REFERENCE ARCHETYPE) */}
      <section
        style={{
          backgroundColor: '#0b1329',
          color: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          padding: '4.5rem 2rem',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          margin: '0 1.5rem'
        }}
      >
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, color: '#ffffff', marginBottom: '1rem' }}>
            Reliable Service With <br />
            <span className="highlight-gold">Lasting Results.</span>
          </h2>
          <p style={{ fontSize: '1rem', color: '#94a3b8', marginBottom: '2rem', lineHeight: 1.6 }}>
            Dapatkan kejelasan data dan psikologi sebelum Anda menyetujui KPR, mengajukan resign, atau mendaftar kuliah S2.
          </p>
          <button
            onClick={() => setActiveTab('hub')}
            className="btn-gold"
            style={{ padding: '0.95rem 2.25rem', fontSize: '1rem' }}
          >
            <span>Mulai Simulasi Sekarang</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

    </div>
  );
};
