import React, { useState } from 'react';
import { BookOpen, ArrowRight, Clock, Calendar, ArrowLeft, ShieldCheck } from 'lucide-react';
import { ARTICLES_DATA, Article } from '../data/articlesData';

interface ArticlesPageProps {
  setActiveTab: (tab: string) => void;
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({ setActiveTab }) => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  if (selectedArticle) {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', maxWidth: '840px', margin: '0 auto' }}>
        <button
          onClick={() => setSelectedArticle(null)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}
        >
          <ArrowLeft size={16} /> Kembali ke Daftar Riset
        </button>

        <div>
          <span className="badge badge-indigo" style={{ marginBottom: '0.75rem' }}>
            {selectedArticle.category.toUpperCase()}
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.5rem)', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.2 }}>
            {selectedArticle.title}
          </h1>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            fontSize: '0.825rem',
            color: 'var(--text-light)',
            marginTop: '1rem',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid var(--border-subtle)'
          }}>
            <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{selectedArticle.author}</span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Calendar size={14} /> {selectedArticle.publishedDate}
            </span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={14} /> {selectedArticle.readTime}
            </span>
          </div>
        </div>

        {/* Content Render Double Bezel */}
        <div className="double-bezel">
          <div className="bezel-inner" style={{ padding: '2.5rem 2rem' }}>
            <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1.75rem', fontStyle: 'italic', lineHeight: 1.6, borderLeft: '3px solid var(--accent-indigo)', paddingLeft: '1rem' }}>
              "{selectedArticle.summary}"
            </p>

            <div 
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '1rem', color: 'var(--text-main)', lineHeight: 1.8 }}
              dangerouslySetInnerHTML={{
                __html: selectedArticle.contentMarkdown
                  .replace(/### (.*)/g, '<h3 style="font-size:1.35rem; font-weight:800; margin-top:1.75rem; margin-bottom:0.6rem; color:var(--text-main);">$1</h3>')
                  .replace(/#### (.*)/g, '<h4 style="font-size:1.15rem; font-weight:700; margin-top:1.25rem; margin-bottom:0.5rem; color:var(--text-main);">$1</h4>')
                  .replace(/- \*\*(.*?)\*\*: (.*)/g, '<li style="margin-left:1.25rem; margin-bottom:0.5rem;"><strong>$1</strong>: $2</li>')
                  .replace(/1\. \*\*(.*?)\*\*: (.*)/g, '<li style="margin-left:1.25rem; margin-bottom:0.5rem;"><strong>$1</strong>: $2</li>')
              }} 
            />

            <div style={{
              marginTop: '3rem',
              padding: '1.75rem',
              backgroundColor: 'var(--bg-primary)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  Uji Skenario Keputusan Anda Sendiri
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Jalankan simulator Averis dengan kalkulasi presisi 3-layer.
                </p>
              </div>

              <button
                onClick={() => setActiveTab(selectedArticle.relatedSimulatorId)}
                className="btn-primary"
              >
                <span>Jalankan Simulator</span>
                <div className="btn-icon-circle">
                  <ArrowRight size={15} />
                </div>
              </button>
            </div>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', paddingTop: '1rem' }}>
      <div>
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--accent-indigo)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Publikasi & Framework
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginTop: '0.3rem', color: 'var(--text-main)' }}>
          Riset & Kerangka Kerja Keputusan
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '65ch' }}>
          Artikel riset independen yang membedah asumsi statistik, formula inflasi BPS, dan metodologi di balik simulator Averis.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem' }}>
        {ARTICLES_DATA.map((article) => (
          <div
            key={article.slug}
            onClick={() => setSelectedArticle(article)}
            className="card card-interactive"
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '1.75rem' }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span className="badge badge-indigo">{article.category}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
                  <Clock size={14} /> {article.readTime}
                </span>
              </div>

              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.6rem', color: 'var(--text-main)', lineHeight: 1.35 }}>
                {article.title}
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {article.summary}
              </p>
            </div>

            <div style={{
              marginTop: '1.75rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: 'var(--text-main)'
            }}>
              <span>Baca Artikel Riset</span>
              <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ArrowRight size={15} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
