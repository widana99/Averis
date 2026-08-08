import React from 'react';
import { Bookmark, Trash2, ArrowRight, Calendar, Compass, UserCheck, Cloud, Database, LogOut } from 'lucide-react';
import { isSupabaseConfigured, signOutWithSupabase } from '../lib/supabaseClient';

interface SavedRun {
  id?: string;
  simulatorId: string;
  title: string;
  date: string;
  summary: string;
  recommendation: string;
  payload: any;
}

interface DashboardPageProps {
  savedRuns: SavedRun[];
  onOpenRun: (simulatorId: string, payload: any) => void;
  onClearRun: (index: number) => void;
  setActiveTab: (tab: string) => void;
  user: { name: string; email: string; id?: string } | null;
  openAuthModal: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  savedRuns,
  onOpenRun,
  onClearRun,
  setActiveTab,
  user,
  openAuthModal
}) => {
  const handleLogout = async () => {
    await signOutWithSupabase();
    localStorage.removeItem('averis_user');
    window.location.reload();
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', paddingTop: '1rem', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* User Header Card */}
      <div className="double-bezel">
        <div className="bezel-inner" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              backgroundColor: 'var(--accent-indigo)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.5rem',
              fontFamily: 'var(--font-heading)'
            }}>
              {user ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                  {user ? user.name : 'Pengguna Tamu'}
                </h2>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {user ? user.email : 'Hasil disimpan di penyimpanan lokal browser Anda.'}
              </p>
            </div>
          </div>

          {!user ? (
            <button onClick={openAuthModal} className="btn-secondary">
              <UserCheck size={16} />
              <span>Hubungkan Akun</span>
            </button>
          ) : (
            <button onClick={handleLogout} className="btn-secondary" style={{ color: 'var(--accent-rose)', borderColor: '#fecdd3' }}>
              <LogOut size={16} />
              <span>Keluar</span>
            </button>
          )}
        </div>
      </div>

      {/* Saved Runs Directory Header */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Hasil Decision Runs Tersimpan ({savedRuns.length})
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Buka kembali simulasi yang pernah Anda simpan untuk membandingkan skenario.
            </p>
          </div>

          <button onClick={() => setActiveTab('hub')} className="btn-primary" style={{ padding: '0.75rem 1.4rem', fontSize: '0.9rem' }}>
            <span>Simulasi Baru</span>
            <div className="btn-icon-circle">
              <Compass size={15} />
            </div>
          </button>
        </div>

        {savedRuns.length === 0 ? (
          <div className="double-bezel">
            <div className="bezel-inner" style={{ padding: '4rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Bookmark size={26} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                Belum Ada Analisis yang Disimpan
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', maxWidth: '420px', lineHeight: 1.6 }}>
                Jalankan salah satu simulator dan tekan "Simpan Hasil Decision Run" untuk mengarsipkan skenario Anda di sini.
              </p>
              <button onClick={() => setActiveTab('hub')} className="btn-primary" style={{ marginTop: '0.5rem' }}>
                <span>Mulai Simulasi Pertama</span>
                <div className="btn-icon-circle">
                  <ArrowRight size={15} />
                </div>
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {savedRuns.map((run, index) => (
              <div key={index} className="double-bezel">
                <div className="bezel-inner" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <span className="badge badge-indigo" style={{ marginBottom: '0.5rem' }}>
                        {run.recommendation}
                      </span>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
                        {run.title}
                      </h3>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
                        <Calendar size={14} /> {run.date}
                      </span>
                      <button
                        onClick={() => onClearRun(index)}
                        style={{ color: 'var(--accent-rose)', padding: '0.4rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }}
                        title="Hapus"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, fontStyle: 'italic', backgroundColor: 'var(--bg-primary)', padding: '0.85rem 1.1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-indigo)' }}>
                    "{run.summary}"
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => onOpenRun(run.simulatorId, run.payload)}
                      className="btn-secondary"
                      style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}
                    >
                      <span>Buka Skenario Ini</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
