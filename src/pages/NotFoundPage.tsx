import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <div
        style={{
          fontSize: 72,
          fontWeight: 800,
          fontFamily: 'Space Grotesk, sans-serif',
          color: 'var(--primary)',
          lineHeight: 1,
          marginBottom: 12,
        }}
      >
        404
      </div>
      <h1 style={{ fontSize: 28, marginBottom: 10 }}>Halaman Tidak Ditemukan</h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: 460, margin: '0 auto 24px auto' }}>
        Sepertinya halaman atau URL yang kamu cari sudah dipindahkan, tidak tersedia, atau belum dibuat.
      </p>
      <Link to="/" className="btn">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
