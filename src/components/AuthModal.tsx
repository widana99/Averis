import React, { useState } from 'react';
import { X, Lock, Mail, UserCheck, ShieldCheck, Database, Cloud } from 'lucide-react';
import { isSupabaseConfigured, signInWithSupabase, signUpWithSupabase } from '../lib/supabaseClient';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string; id?: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setErrorMsg('');

    if (isSupabaseConfigured && password) {
      if (mode === 'REGISTER') {
        const { data, error } = await signUpWithSupabase(email, password, name || email.split('@')[0]);
        if (error) {
          setErrorMsg(error.message);
          setLoading(false);
          return;
        }
        onLoginSuccess({
          name: name || email.split('@')[0],
          email,
          id: data?.user?.id
        });
      } else {
        const { data, error } = await signInWithSupabase(email, password);
        if (error) {
          setErrorMsg(error.message);
          setLoading(false);
          return;
        }
        onLoginSuccess({
          name: data?.user?.user_metadata?.full_name || email.split('@')[0],
          email,
          id: data?.user?.id
        });
      }
    } else {
      // LocalStorage Fallback Mode
      onLoginSuccess({
        name: name || email.split('@')[0],
        email
      });
    }

    setLoading(false);
    onClose();
  };

  const handleQuickDemo = () => {
    onLoginSuccess({
      name: 'Pro Professional',
      email: 'user@averis.id'
    });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="animate-fade-in" style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl)',
        width: '100%',
        maxWidth: '440px',
        padding: '2rem',
        boxShadow: 'var(--shadow-lg)',
        position: 'relative'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            color: 'var(--text-light)'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: 'var(--accent-indigo-subtle)',
            color: 'var(--accent-indigo)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Lock size={22} />
          </div>

          <span className={`badge ${isSupabaseConfigured ? 'badge-emerald' : 'badge-indigo'}`} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem' }}>
            {isSupabaseConfigured ? <Cloud size={14} /> : <Database size={14} />}
            {isSupabaseConfigured ? 'Supabase Cloud Connected' : 'Local Storage Mode'}
          </span>
        </div>

        <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
          {mode === 'LOGIN' ? 'Masuk ke Akun Averis' : 'Buat Akun Baru'}
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
          {isSupabaseConfigured ? 
            'Sinkronkan hasil analisis keputusan Anda ke Supabase Cloud DB.' : 
            'Simpan hasil analisis keputusan Anda di browser ini dengan aman.'}
        </p>

        {/* Tab Selector */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-subtle)', marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={() => setMode('LOGIN')}
            style={{
              flex: 1,
              padding: '0.5rem',
              fontWeight: 700,
              fontSize: '0.85rem',
              color: mode === 'LOGIN' ? 'var(--accent-indigo)' : 'var(--text-muted)',
              borderBottom: mode === 'LOGIN' ? '2px solid var(--accent-indigo)' : 'none',
              background: 'none',
              cursor: 'pointer'
            }}
          >
            Masuk (Login)
          </button>
          <button
            type="button"
            onClick={() => setMode('REGISTER')}
            style={{
              flex: 1,
              padding: '0.5rem',
              fontWeight: 700,
              fontSize: '0.85rem',
              color: mode === 'REGISTER' ? 'var(--accent-indigo)' : 'var(--text-muted)',
              borderBottom: mode === 'REGISTER' ? '2px solid var(--accent-indigo)' : 'none',
              background: 'none',
              cursor: 'pointer'
            }}
          >
            Daftar (Register)
          </button>
        </div>

        {errorMsg && (
          <div style={{ padding: '0.65rem', backgroundColor: '#fef2f2', border: '1px solid #fecdd3', color: '#991b1b', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', marginBottom: '1rem' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mode === 'REGISTER' && (
            <div className="form-group">
              <label className="form-label">Nama Lengkap</label>
              <input
                type="text"
                placeholder="Contoh: Alex Pratama"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Alamat Email</label>
            <input
              type="email"
              placeholder="nama@email.com"
              required
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Kata Sandi (Password)</label>
            <input
              type="password"
              placeholder="••••••••"
              required={isSupabaseConfigured}
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
            <Mail size={18} />
            {loading ? 'Memproses...' : (mode === 'LOGIN' ? 'Masuk ke Akun' : 'Daftar Akun Baru')}
          </button>
        </form>

        <div style={{
          margin: '1.25rem 0',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          color: 'var(--text-light)',
          fontSize: '0.8rem'
        }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-subtle)' }} />
          <span>ATAU UJI COBA</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-subtle)' }} />
        </div>

        <button
          type="button"
          onClick={handleQuickDemo}
          className="btn-secondary"
          style={{ width: '100%', justifyContent: 'center' }}
        >
          <UserCheck size={18} />
          Masuk Mode Demo Cepat (1-Klik)
        </button>

        <div style={{
          marginTop: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.75rem',
          color: 'var(--text-light)'
        }}>
          <ShieldCheck size={16} color="var(--accent-emerald)" />
          <span>Bebas spam. Data disimpan secara aman sesuai batas kuota Supabase Free.</span>
        </div>
      </div>
    </div>
  );
};
