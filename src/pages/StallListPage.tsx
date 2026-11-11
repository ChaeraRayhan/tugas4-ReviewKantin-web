import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { stallApi } from '../api/stallApi';
import { getErrorMessage } from '../utils/errorMessage';
import { StateMessage } from '../components/StateMessage';
import { useAuth } from '../context/AuthContext';
import { canCreateStall } from '../utils/permissions';
import type { Stall } from '../types';

const CATEGORIES = ['', 'Makanan', 'Minuman', 'Snack'];

export default function StallListPage() {
  const { user } = useAuth();

  const [stalls, setStalls] = useState<Stall[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(6);
  const [search, setSearch] = useState('');
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Ambil data warung dari backend Express: GET /stalls?search=&category=&page=&limit=
  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    stallApi
      .list({
        search: keyword || undefined,
        category: category || undefined,
        page,
        limit,
      })
      .then((res) => {
        if (cancelled) return;
        setStalls(res.data);
        setTotal(res.meta.total);
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [keyword, category, page, limit, reloadKey]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPage(1);
    setKeyword(search.trim());
  };

  const handleClearSearch = () => {
    setSearch('');
    setKeyword('');
    setPage(1);
  };

  const handleCategorySelect = (cat: string) => {
    setCategory(cat);
    setPage(1);
  };

  const handleResetAll = () => {
    setSearch('');
    setKeyword('');
    setCategory('');
    setPage(1);
    setReloadKey((k) => k + 1);
  };

  return (
    <section>
      {/* Hero Section terinspirasi dari praktikum-rsi.prayudahlah.dev */}
      <div className="hero-section">
        <div className="hero-pill">
          <span>✨ Katalog Kantin</span>
          <span>·</span>
          <span>Warung, Menu & Ulasan</span>
        </div>

        <h1 className="hero-title">
          Jelajahi Kuliner <span className="hero-highlight">Kantin Kampus</span>
        </h1>
        <p className="hero-subtitle">
          Temukan warung favorit, menu lezat, dan bagikan ulasan kulinermu ദ്ദി ˉ꒳ˉ )✧
        </p>

      </div>

      {/* Toolbar: Pencarian, Kategori, & Opsi Limit */}
      <div className="toolbar-container">
        <form className="search-form" onSubmit={handleSearchSubmit}>
          <div className="search-input-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Cari warung berdasarkan nama... (tekan Enter)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={handleClearSearch}
                title="Hapus pencarian"
              >
                ✕
              </button>
            )}
          </div>
          <button type="submit" className="btn">
            🔍 Cari
          </button>
          {canCreateStall(user) && (
            <Link to="/stalls/new" className="btn" style={{ whiteSpace: 'nowrap' }}>
              + Tambah Warung
            </Link>
          )}
        </form>

        <div className="filter-row">
          <div className="category-pills">
            <span style={{ fontSize: 13, color: 'var(--text-muted)', marginRight: 4 }}>
              Kategori:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-btn ${category === cat ? 'active' : ''}`}
                onClick={() => handleCategorySelect(cat)}
              >
                {cat || 'Semua'}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Tampilkan:</span>
            <select
              className="limit-select"
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value={6}>6 per halaman</option>
              <option value={12}>12 per halaman</option>
              <option value={24}>24 per halaman</option>
            </select>
          </div>
        </div>
      </div>

      {/* Feedback State Handling: Loading, Error, Empty, List */}
      {isLoading && (
        <StateMessage
          type="loading"
          message="Mengambil data warung dari backend Express (GET /stalls)..."
        />
      )}

      {!isLoading && error && (
        <StateMessage
          type="error"
          message={error}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      )}

      {!isLoading && !error && stalls.length === 0 && (
        <StateMessage
          type="empty"
          message={
            keyword || category
              ? 'Tidak ada warung yang cocok dengan kata kunci atau filter terpilih.'
              : 'Belum ada data warung di database kantin.'
          }
          onReset={keyword || category ? handleResetAll : undefined}
        />
      )}

      {!isLoading && !error && stalls.length > 0 && (
        <>
          <div style={{ marginBottom: 14, fontSize: 13.5, color: 'var(--text-secondary)' }}>
            Menampilkan <strong>{stalls.length}</strong> dari total <strong>{total}</strong> warung
          </div>

          <div className="stall-grid">
            {stalls.map((s) => (
              <article key={s.id} className="stall-card">
                <div>
                  <div className="stall-header">
                    <div>
                      <h3 className="stall-name">{s.name}</h3>
                      <div className="stall-meta-line">
                        {s.category && <span className="badge badge-category">{s.category}</span>}
                        {s.location && <span>📍 {s.location}</span>}
                      </div>
                    </div>
                    {s.isPopular && (
                      <span className="badge badge-popular">🔥 Populer</span>
                    )}
                  </div>

                  <div className="stall-rating">
                    <span className="rating-stars">⭐</span>
                    <span>{Number(s.avgRating).toFixed(2)}</span>
                    <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
                      ({s.reviewCount} ulasan)
                    </span>
                  </div>

                  <p className="stall-description">
                    {s.description || 'Warung kuliner kantin kampus dengan beragam menu pilihan.'}
                  </p>
                </div>

                <div className="stall-footer">
                  <span>ID Pemilik: #{s.ownerId}</span>
                  <Link to={`/stalls/${s.id}`} className="btn btn-secondary btn-sm">
                    Lihat Detail →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Navigasi Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                ← Sebelumnya
              </button>
              <span className="page-indicator">
                Halaman {page} dari {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Selanjutnya →
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
