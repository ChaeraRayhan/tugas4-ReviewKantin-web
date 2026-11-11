import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { stallApi } from '../api/stallApi';
import { getErrorMessage } from '../utils/errorMessage';
import { StateMessage } from '../components/StateMessage';
import { useAuth } from '../context/AuthContext';
import { canEditStall } from '../utils/permissions';
import type { Stall, StallInput } from '../types';

interface Props {
  mode: 'create' | 'edit';
}

const emptyForm: StallInput = {
  name: '',
  category: '',
  location: '',
  description: '',
};

export default function StallFormPage({ mode }: Props) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [form, setForm] = useState<StallInput>(emptyForm);
  const [loadingData, setLoadingData] = useState(mode === 'edit');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [target, setTarget] = useState<Stall | null>(null);

  // Mode edit: ambil data lama dari backend: GET /stalls/:id
  useEffect(() => {
    if (mode !== 'edit' || !id) return;
    setLoadingData(true);
    stallApi
      .getById(Number(id))
      .then((s) => {
        setTarget(s);
        setForm({
          name: s.name,
          category: s.category ?? '',
          location: s.location ?? '',
          description: s.description ?? '',
        });
      })
      .catch((err) => setLoadError(getErrorMessage(err)))
      .finally(() => setLoadingData(false));
  }, [mode, id]);

  // Pemeriksaan hak akses di sisi client untuk UX (backend tetap melakukan verifikasi otorisasi di middleware)
  if (mode === 'edit' && target && user && !canEditStall(user, target)) {
    return (
      <div>
        <Link to={`/stalls/${target.id}`} className="back-link">
          ← Kembali ke detail warung
        </Link>
        <StateMessage
          type="forbidden"
          message="Anda tidak memiliki izin untuk mengubah warung milik pengguna lain. Hanya pemilik warung ini atau Admin yang diperbolehkan."
        />
      </div>
    );
  }

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) {
      errors.name = 'Nama warung wajib diisi.';
    } else if (form.name.trim().length < 3) {
      errors.name = 'Nama warung minimal 3 karakter.';
    } else if (form.name.length > 100) {
      errors.name = 'Nama warung maksimal 100 karakter.';
    }

    if (form.category && form.category.length > 50) {
      errors.category = 'Kategori maksimal 50 karakter.';
    }

    if (form.location && form.location.length > 100) {
      errors.location = 'Lokasi maksimal 100 karakter.';
    }

    if (form.description && form.description.length > 1000) {
      errors.description = 'Deskripsi maksimal 1000 karakter.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (field: keyof StallInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!validate()) return;

    const payload: StallInput = {
      name: form.name.trim(),
      category: form.category?.trim() || undefined,
      location: form.location?.trim() || undefined,
      description: form.description?.trim() || undefined,
    };

    setSubmitting(true);
    try {
      const saved =
        mode === 'create'
          ? await stallApi.create(payload)
          : await stallApi.update(Number(id), payload);
      navigate(`/stalls/${saved.id}`);
    } catch (err: unknown) {
      const errorObj = err as {
        response?: {
          status?: number;
          data?: {
            message?: string;
            errors?: Array<{ field: string; message: string }> | Record<string, string>;
          };
        };
      };

      const serverErrors = errorObj.response?.data?.errors;
      if (serverErrors) {
        if (Array.isArray(serverErrors)) {
          const mapped: Record<string, string> = {};
          serverErrors.forEach((item) => {
            mapped[item.field] = item.message;
          });
          setFieldErrors(mapped);
        } else if (typeof serverErrors === 'object') {
          setFieldErrors(serverErrors);
        }
      }

      setFormError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingData) {
    return <StateMessage type="loading" message="Memuat formulir data warung..." />;
  }

  if (loadError) {
    return <StateMessage type="error" message={loadError} />;
  }

  return (
    <div>
      <Link to={mode === 'edit' && id ? `/stalls/${id}` : '/'} className="back-link">
        ← Kembali
      </Link>

      <div className="form-card">
        <div className="form-header">
          <h1>{mode === 'create' ? 'Tambah Warung Baru' : 'Ubah Data Warung'}</h1>
          <p>
            {mode === 'create'
              ? 'Lengkapi rincian formulir di bawah ini untuk mendaftarkan warung kantin.'
              : `Memperbarui informasi warung #${id}.`}
          </p>
        </div>

        {formError && (
          <div style={{ marginBottom: 20 }}>
            <StateMessage type="error" message={formError} />
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label">
              Nama Warung <span style={{ color: 'var(--danger)' }}>*</span>
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Contoh: Warung Bu Tini Spesial Kwetiau"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            <span className="form-hint">Minimal 3 karakter, maksimal 100 karakter.</span>
            {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Kategori Kuliner</label>
            <input
              type="text"
              className="form-input"
              placeholder="Contoh: Kwetiau, Nasi, Minuman, Snack"
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
            />
            <span className="form-hint">Maksimal 50 karakter.</span>
            {fieldErrors.category && <span className="field-error">{fieldErrors.category}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Lokasi Warung</label>
            <input
              type="text"
              className="form-input"
              placeholder="Contoh: Kantin FKIP, Blok B-03"
              value={form.location}
              onChange={(e) => handleChange('location', e.target.value)}
            />
            <span className="form-hint">Maksimal 100 karakter.</span>
            {fieldErrors.location && <span className="field-error">{fieldErrors.location}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Deskripsi Warung</label>
            <textarea
              className="form-textarea"
              placeholder="Jelaskan menu andalan, jam buka, atau keunggulan warung ini..."
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
            />
            <span className="form-hint">Maksimal 1000 karakter.</span>
            {fieldErrors.description && (
              <span className="field-error">{fieldErrors.description}</span>
            )}
          </div>

          <div className="form-actions">
            <Link
              to={mode === 'edit' && id ? `/stalls/${id}` : '/'}
              className="btn btn-secondary"
            >
              Batal
            </Link>
            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Menyimpan ke Database...' : mode === 'create' ? 'Simpan Warung' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
