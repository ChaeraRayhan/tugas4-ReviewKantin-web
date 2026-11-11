import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { stallApi } from '../api/stallApi';
import { getErrorMessage } from '../utils/errorMessage';
import { StateMessage } from '../components/StateMessage';
import { useAuth } from '../context/AuthContext';
import { canEditStall, canDeleteStall } from '../utils/permissions';
import type { Stall, MenuItem } from '../types';

export default function StallDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [stall, setStall] = useState<Stall | null>(null);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const loadData = () => {
    setIsLoading(true);
    setError(null);
    setNotFound(false);

    const stallId = Number(id);
    if (isNaN(stallId)) {
      setNotFound(true);
      setIsLoading(false);
      return;
    }

    Promise.all([
      stallApi.getById(stallId),
      stallApi.getMenus(stallId).catch(() => [] as MenuItem[]),
    ])
      .then(([stallData, menuData]) => {
        setStall(stallData);
        setMenus(menuData || []);
      })
      .catch((err) => {
        if (err?.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(loadData, [id]);

  const handleDeleteConfirm = async () => {
    if (!stall) return;
    setIsDeleting(true);
    try {
      await stallApi.remove(stall.id);
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err));
      setShowDeleteModal(false);
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return <StateMessage type="loading" message="Memuat detail warung dari backend Express..." />;
  }

  if (notFound) {
    return (
      <div>
        <Link to="/" className="back-link">
          ← Kembali ke daftar warung
        </Link>
        <StateMessage
          type="empty"
          message={`Warung dengan ID #${id} tidak ditemukan di database.`}
        />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Link to="/" className="back-link">
          ← Kembali ke daftar warung
        </Link>
        <StateMessage type="error" message={error} onRetry={loadData} />
      </div>
    );
  }

  if (!stall) return null;

  const isOwnerOfStall = user?.role === 'owner' && stall.ownerId === user.id;

  return (
    <div>
      <Link to="/" className="back-link">
        ← Kembali ke daftar warung
      </Link>

      <article className="form-card" style={{ maxWidth: 760 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ fontSize: 28, marginBottom: 8 }}>{stall.name}</h1>
            <div className="stall-meta-line" style={{ marginBottom: 16 }}>
              {stall.category && <span className="badge badge-category">{stall.category}</span>}
              {stall.location && <span>📍 {stall.location}</span>}
              <span>· ID Pemilik: #{stall.ownerId}</span>
            </div>
          </div>
          {stall.isPopular && <span className="badge badge-popular">🔥 Populer</span>}
        </div>

        {/* Rating Box */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 16px',
            backgroundColor: 'var(--bg-surface)',
            borderRadius: 12,
            border: '1px solid var(--border-color)',
            marginBottom: 20,
          }}
        >
          <span style={{ fontSize: 24 }}>⭐</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>
              {Number(stall.avgRating).toFixed(2)}{' '}
              <span style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: 13 }}>
                dari 5.00
              </span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              Berdasarkan {stall.reviewCount} ulasan mahasiswa
            </div>
          </div>
        </div>

        {/* Deskripsi */}
        <div style={{ marginBottom: 28 }}>
          <h4 style={{ fontSize: 15, marginBottom: 6, color: 'var(--text-secondary)' }}>
            Tentang Warung
          </h4>
          <p style={{ color: 'var(--text-main)', lineHeight: 1.6 }}>
            {stall.description || 'Tidak ada deskripsi yang ditambahkan untuk warung ini.'}
          </p>
        </div>

        {/* Daftar Menu (bila tersedia di database) */}
        {menus.length > 0 && (
          <div style={{ marginBottom: 28 }}>
            <h4 style={{ fontSize: 16, marginBottom: 12 }}>📋 Daftar Menu</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {menus.map((m) => (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    borderRadius: 10,
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{m.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 600 }}>
                      Rp {m.price.toLocaleString('id-ID')}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        padding: '2px 8px',
                        borderRadius: 999,
                        backgroundColor: m.isAvailable ? 'var(--success-light)' : 'var(--danger-light)',
                        color: m.isAvailable ? 'var(--success)' : 'var(--danger)',
                        fontWeight: 600,
                      }}
                    >
                      {m.isAvailable ? 'Tersedia' : 'Habis'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Toolbar Berdasarkan Role Pengguna */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {user ? (
              <span>
                Status: Login sebagai <strong className={`role-pill role-${user.role}`}>{user.role}</strong>
                {isOwnerOfStall && ' (Pemilik Warung Ini)'}
              </span>
            ) : (
              <span>Mode Publik (Login untuk akses pengelolaan)</span>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {user && canEditStall(user, stall) && (
              <Link to={`/stalls/${stall.id}/edit`} className="btn btn-secondary btn-sm">
                ✏️ Ubah Warung
              </Link>
            )}

            {user && canDeleteStall(user) && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => setShowDeleteModal(true)}
              >
                🗑️ Hapus Warung
              </button>
            )}
          </div>
        </div>
      </article>

      {/* Modal Konfirmasi Hapus (Admin Only) */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: 20, marginBottom: 12 }}>Konfirmasi Penghapusan</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
              Apakah Anda yakin ingin menghapus warung <strong>"{stall.name}"</strong>? Data yang dihapus
              dari database tidak dapat dipulihkan kembali.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
              >
                Batal
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
              >
                {isDeleting ? 'Menghapus...' : 'Ya, Hapus Warung'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
