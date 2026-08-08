import React, { useState } from 'react';
import { CheckSquare, Square, Copy, Check, ListChecks, ArrowRight, ShieldCheck } from 'lucide-react';

export interface ActionableChecklistProps {
  recommendation: string;
  simulatorTitle: string;
}

interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  category: 'FINANCIAL' | 'CAREER' | 'ADMIN' | 'MINDSET';
}

export const ActionableChecklist: React.FC<ActionableChecklistProps> = ({
  recommendation,
  simulatorTitle
}) => {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copiedText, setCopiedText] = useState(false);

  const getChecklistItems = (): ChecklistItem[] => {
    if (recommendation.includes('BUY')) {
      return [
        { id: 'kpr-1', title: 'Audit Saldo Dana Darurat Terpisah dari DP', detail: 'Pastikan simpanan dana darurat (minimal 6 bulan pengeluaran) tidak ikut terpakai untuk uang muka KPR & BPHTB.', category: 'FINANCIAL' },
        { id: 'kpr-2', title: 'Bandingkan Suku Bunga Floating 3 Bank', detail: 'Minta penawaran resmi dari minimal 3 bank (BUMN & Swasta) untuk melihat simulasi bunga floating pasca fixed period.', category: 'ADMIN' },
        { id: 'kpr-3', title: 'Alokasikan Dana Biaya Notaris & Biaya Akad (~5%)', detail: 'Siapkan tambahan tunai 5% dari harga rumah untuk BPHTB, appraisal, asuransi jiwa KPR, dan legalitas.', category: 'FINANCIAL' },
        { id: 'kpr-4', title: 'Cek Sertifikat Properti & Izin IMB/PBG', detail: 'Lakukan verifikasi legalitas sertifikat (SHM/HGB) dan IMB di kantor pertanahan setempat sebelum tanda tangan kesepakatan.', category: 'ADMIN' },
        { id: 'kpr-5', title: 'Simulasikan Angsuran pada Sketsa Skenario Bunga 12%', detail: 'Uji kekuatan arus kas bulanan Anda jika suku bunga floating mendadak melonjak hingga 12%.', category: 'MINDSET' }
      ];
    }

    if (recommendation.includes('RENT')) {
      return [
        { id: 'rent-1', title: 'Otomatisasi Investasi Modal DP', detail: 'Segera alokasikan modal DP yang belum dipakai ke instrumen pasar modal (Reksa Dana/SBN) dengan sistem debit otomatis.', category: 'FINANCIAL' },
        { id: 'rent-2', title: 'Negosiasi Kontrak Sewa Long-Term (2-3 Tahun)', detail: 'Tawar harga sewa lebih murah dengan memberikan komitmen masa sewa 2-3 tahun sekaligus.', category: 'ADMIN' },
        { id: 'rent-3', title: 'Siapkan Pos Selisih Sewa & KPR di Portofolio', detail: 'Setiap bulan, disiplin investasikan selisih biaya (Cicilan KPR yang gagal dibeli − Biaya Sewa Riil).', category: 'FINANCIAL' },
        { id: 'rent-4', title: 'Jaga Fleksibilitas & Mobilitas Karir', detail: 'Manfaatkan fleksibilitas sewa untuk mengambil peluang karir di lokasi strategis lain tanpa beban aset properti.', category: 'CAREER' },
        { id: 'rent-5', title: 'Evaluasi Ulang Indeks Harga Properti Setiap 2 Tahun', detail: 'Jadwalkan review periodik 24 bulan sekali untuk mengecek perkembangan pasar properti lokal.', category: 'MINDSET' }
      ];
    }

    if (recommendation.includes('RESIGN_NOW')) {
      return [
        { id: 'resign-1', title: 'Kunci & Amankan Rekening Runway 6+ Bulan', detail: 'Pindahkan dana darurat ke rekening bank terpisah yang tidak terhubung dengan kartu kredit/debit belanja harian.', category: 'FINANCIAL' },
        { id: 'resign-2', title: 'Pindahkan Asuransi Kesehatan ke BPJS Mandiri', detail: 'Segera daftar/aktifkan BPJS Kesehatan mandiri sebelum masa asuransi kesehatan kantor berakhir.', category: 'ADMIN' },
        { id: 'resign-3', title: 'Susun Rencana Pemulihan Burnout (Rest & Reset)', detail: 'Jadwalkan 2-3 minggu pertama penuh untuk pemulihan fisik dan mental tanpa tekanan mencari kerja.', category: 'MINDSET' },
        { id: 'resign-4', title: 'Update Portofolio & LinkedIn Profile', detail: 'Perbarui daftar pencapaian karir terbaru, rekomendasi rekan kerja, dan portofolio proyek di LinkedIn.', category: 'CAREER' },
        { id: 'resign-5', title: 'Tetapkan Budget Pengeluaran Ketat Masa Pencarian', detail: 'Batasi pengeluaran non-esensial ke angka pengeluaran dasar yang dihitung dalam simulasi.', category: 'FINANCIAL' }
      ];
    }

    if (recommendation.includes('PREPARE') || recommendation.includes('STAY_EMPLOYED')) {
      return [
        { id: 'stay-1', title: 'Akumulasi Tambahan Runway Finansial (Target 6 Bulan)', detail: 'Sisihkan 40%+ dari gaji bulanan saat ini untuk menambah tabungan hingga mencapai batas aman runway.', category: 'FINANCIAL' },
        { id: 'stay-2', title: 'Mulai Pasang Radar Job Hunting Sambil Bekerja', detail: 'Lakukan rekrutmen pasif: kirim lamaran dan ikuti wawancara tanpa harus memutus penghasilan rutin.', category: 'CAREER' },
        { id: 'stay-3', title: 'Negosiasi Work-Life Balance / Delegation di Kantor', detail: 'Diskusikan redistribusi beban kerja dengan atasan untuk menurunkan tingkat stres harian.', category: 'MINDSET' },
        { id: 'stay-4', title: 'Eksplorasi Pemasukan Sampingan (Side Hustle)', detail: 'Cari proyek freelance skala kecil untuk menguji potensi pemasukan alternatif pasca resign nanti.', category: 'FINANCIAL' },
        { id: 'stay-5', title: 'Review Ulang Kesiapan Resign Setiap 3 Bulan', detail: 'Lakukan simulasi ulang di Averis 90 hari dari sekarang setelah saldo tabungan bertambah.', category: 'ADMIN' }
      ];
    }

    if (recommendation.includes('S2_NOW')) {
      return [
        { id: 's2-1', title: 'Lakukan Pengajuan Beasiswa Penuh / Parsial', detail: 'Daftar program beasiswa resmi (LPDP/Kampus/Pemerintah) untuk menekan biaya modal investasi S2.', category: 'FINANCIAL' },
        { id: 's2-2', title: 'Riset Kurikulum & Perusahaan Target Pasca-Lulus', detail: 'Pastikan mata kuliah dan jaringan alumni kampus S2 sesuai dengan ekspektasi kenaikan gaji (+50%).', category: 'CAREER' },
        { id: 's2-3', title: 'Siapkan Dana Biaya Hidup Selama Masa Kuliah', detail: 'Untuk full-time S2, amankan tabungan biaya hidup bulanan terpisah di luar biaya SPP/Tuition.', category: 'FINANCIAL' },
        { id: 's2-4', title: 'Minta Surat Rekomendasi Atasan & Dosen', detail: 'Persiapkan dokumen administrasi rekomendasi akademik & profesional jauh-jauh hari.', category: 'ADMIN' },
        { id: 's2-5', title: 'Tetapkan Horizon Karir Pasca Lulus (Payback Target)', detail: 'Buat komitmen fokus karir 2-4 tahun pasca lulus untuk mengembalikan lost salary masa kuliah.', category: 'MINDSET' }
      ];
    }

    if (recommendation.includes('MOVE')) {
      return [
        { id: 'move-1', title: 'Negosiasi Paket Relokasi & Sign-on Bonus', detail: 'Minta tunjangan relokasi sekali bayar dari perusahaan baru untuk menutup biaya pindah & deposit tempat tinggal.', category: 'FINANCIAL' },
        { id: 'move-2', title: 'Riset Harga Sewa Tempat Tinggal Dekat Kantor Baru', detail: 'Survei tempat tinggal yang efisien ongkos transportasi dan sesuai estimasi indeks biaya hidup kota tujuan.', category: 'ADMIN' },
        { id: 'move-3', title: 'Audit Perbedaan Komponen Pajak & UMR Daerah', detail: 'Pahami skema potongan pajak THP dan fasilitas kesehatan lokal di kota tujuan.', category: 'ADMIN' },
        { id: 'move-4', title: 'Bangun Network Komunitas Lokal & Rekan Kerja', detail: 'Mulai jalin kontak dengan rekan kantor atau jaringan alumni di kota baru untuk mempermudah adaptasi.', category: 'CAREER' },
        { id: 'move-5', title: 'Disiplin Alokasi Selisih Tabungan Bersih Bulanan', detail: 'Langsung simpan kenaikan sisa tabungan bersih ke investasi, jangan biarkan gaya hidup langsung membengkak.', category: 'FINANCIAL' }
      ];
    }

    if (recommendation.includes('FREELANCE')) {
      return [
        { id: 'freelance-1', title: 'Daftar Asuransi Kesehatan & BPJS Ketenagakerjaan Mandiri', detail: 'Segera daftarkan BPJS Kesehatan BPU dan Asuransi Swasta sebelum melepaskan status karyawan.', category: 'FINANCIAL' },
        { id: 'freelance-2', title: 'Siapkan Dana Darurat Spesial Freelance (9 Bulan)', detail: 'Tingkatkan dana darurat dari standar 6 bulan menjadi 9 bulan untuk mengantisipasi periode sepi klien.', category: 'FINANCIAL' },
        { id: 'freelance-3', title: 'Buat Draf Kontrak Kerja & Template Invoice Standar', detail: 'Siapkan dokumen hukum periklanan, pasal pembayaran DP 50%, dan denda keterlambatan invoice.', category: 'ADMIN' },
        { id: 'freelance-4', title: 'Tentukan Rate Card Harian/Jam Berdasarkan Risk-Adjusted Income', detail: 'Pastikan tarif kerja menutupi biaya operasional, pajak mandiri, THR, dan periode bench time.', category: 'CAREER' },
        { id: 'freelance-5', title: 'Pisahkan Rekening Operasional Bisnis & Personal', detail: 'Buka rekening terpisah untuk mengelola arus kas usaha freelance dan konsumsi harian.', category: 'ADMIN' }
      ];
    }

    // Default General Actions
    return [
      { id: 'gen-1', title: 'Dokumentasikan Hasil Simulasi ke Format PDF Memo', detail: 'Unduh memo eksekutif untuk dijadikan arsip perencanaan keuangan atau bahan diskusi pasangan/atasan.', category: 'ADMIN' },
      { id: 'gen-2', title: 'Tinjau Ulang Asumsi Inflasi & Imbal Hasil Secara Berkala', detail: 'Perbarui parameter suku bunga & harga properti setiap 6 bulan sesuai rilis resmi BPS/BI.', category: 'FINANCIAL' },
      { id: 'gen-3', title: 'Konsultasikan Keputusan Finansial Besar dengan Keluarga', detail: 'Diskusikan peta trade-off dan risiko utama hasil simulasi bersama keluarga atau pasangan.', category: 'MINDSET' },
      { id: 'gen-4', title: 'Uji Ketahanan Keputusan di Modul Macro Stress Test', detail: 'Gunakan preset krisis atau suku bunga tinggi untuk melihat batas keamanan keputusan Anda.', category: 'FINANCIAL' },
      { id: 'gen-5', title: 'Simpan Run Ini di Dashboard Profil Anda', detail: 'Simpan hasil simulasi agar bisa dibandingkan dengan skenario alternatif di masa mendatang.', category: 'ADMIN' }
    ];
  };

  const items = getChecklistItems();

  const toggleCheck = (id: string) => {
    setCheckedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checkedIds).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / items.length) * 100);

  const handleCopyChecklist = () => {
    const textToCopy = `📌 *ACTIONABLE CHECKLIST - ${simulatorTitle.toUpperCase()}*\n` +
      `*Rekomendasi*: ${recommendation}\n` +
      `*Progres Eksekusi*: ${completedCount}/${items.length} (${progressPercent}% Selesai)\n\n` +
      items.map((item, idx) => {
        const isDone = checkedIds[item.id] ? '[✓]' : '[ ]';
        return `${idx + 1}. ${isDone} ${item.title}\n   👉 ${item.detail}`;
      }).join('\n\n') +
      `\n\n_Dibuat via Averis Decision Lab - Static-First Financial Simulator_`;

    navigator.clipboard.writeText(textToCopy);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-xl)',
      padding: '2rem',
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-indigo)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <ListChecks size={18} />
            <span>Eksekusi Langkah Nyata (Actionable Checklist)</span>
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '0.2rem', color: 'var(--text-main)' }}>
            5 Langkah Praktis Pasca Simulasi
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Daftar periksa konkret untuk memandu tindakan rasional Anda pasca menerima rekomendasi.
          </p>
        </div>

        <button
          onClick={handleCopyChecklist}
          className="btn btn-secondary"
          style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          {copiedText ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
          <span>{copiedText ? 'Checklist Tersalin!' : 'Salin Checklist'}</span>
        </button>
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: '1.5rem', backgroundColor: 'var(--bg-primary)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>
          <span style={{ color: 'var(--text-main)' }}>Kesiapan Eksekusi Keputusan</span>
          <span style={{ color: 'var(--accent-indigo)' }}>{completedCount} dari {items.length} Selesai ({progressPercent}%)</span>
        </div>
        <div style={{ height: '8px', width: '100%', backgroundColor: 'var(--border-subtle)', borderRadius: '4px', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${progressPercent}%`,
              backgroundColor: progressPercent === 100 ? 'var(--accent-emerald)' : 'var(--accent-indigo)',
              transition: 'width 0.4s ease'
            }}
          />
        </div>
      </div>

      {/* Interactive Items List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {items.map((item, index) => {
          const isChecked = !!checkedIds[item.id];
          return (
            <div
              key={item.id}
              onClick={() => toggleCheck(item.id)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1rem',
                backgroundColor: isChecked ? 'var(--accent-indigo-subtle)' : '#ffffff',
                border: isChecked ? '1px solid #c7d2fe' : '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ marginTop: '0.15rem', color: isChecked ? 'var(--accent-indigo)' : 'var(--text-light)' }}>
                {isChecked ? <CheckSquare size={20} /> : <Square size={20} />}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-indigo)', backgroundColor: '#ffffff', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
                    Langkah {index + 1}
                  </span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: isChecked ? 'var(--accent-indigo)' : 'var(--text-main)', textDecoration: isChecked ? 'line-through' : 'none' }}>
                    {item.title}
                  </span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                  {item.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-light)' }}>
        <ShieldCheck size={16} color="var(--accent-emerald)" />
        <span>Checklist ini dirancang berdasarkan prinsip independensi riset keputusan finansial Averis.</span>
      </div>
    </div>
  );
};
