import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/errorMessage';
import { StateMessage } from '../components/StateMessage';
import { PasswordVisibilityIcon } from '../components/PasswordVisibilityIcon';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!name.trim()) {
      errors.name = 'Nama lengkap wajib diisi.';
    } else if (name.trim().length < 3) {
      errors.name = 'Nama minimal 3 karakter.';
    } else if (name.length > 100) {
      errors.name = 'Nama maksimal 100 karakter.';
    }

    if (!email.trim()) {
      errors.email = 'Email wajib diisi.';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      errors.email = 'Format email tidak valid (harus mengandung @ dan domain).';
    }

    if (!password) {
      errors.password = 'Password wajib diisi.';
    } else if (password.length < 8) {
      errors.password = 'Password minimal 8 karakter sesuai aturan backend.';
    } else if (password.length > 72) {
      errors.password = 'Password maksimal 72 karakter.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });
      navigate('/');
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } }).response?.status;
      if (status === 409) {
        setError('Alamat email sudah terdaftar. Silakan gunakan email lain atau login.');
      } else {
        setError(getErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="form-card">
        <div className="form-header">
          <span style={{ fontSize: 32 }}>📝</span>
          <h1>Daftar Akun Baru</h1>
          <p>Buat akun untuk menjelajahi dan memberikan ulasan kantin kampus.</p>
        </div>

        {error && (
          <div style={{ marginBottom: 18 }}>
            <StateMessage type="error" message={error} />
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label">
              Nama Lengkap <span style={{ color: 'var(--danger)' }}>*</span>
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Contoh: Rina Kusuma"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
              }}
            />
            <span className="form-hint">Minimal 3 karakter.</span>
            {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              Alamat Email <span style={{ color: 'var(--danger)' }}>*</span>
            </label>
            <input
              type="email"
              className="form-input"
              placeholder="rina@student.test"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
              }}
            />
            <span className="form-hint">Email aktif untuk verifikasi akun.</span>
            {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              Password <span style={{ color: 'var(--danger)' }}>*</span>
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Minimal 8 karakter..."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
                }}
                style={{ paddingRight: 40 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  fontSize: 15,
                }}
                title={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
              >
                <PasswordVisibilityIcon visible={showPassword} />
              </button>
            </div>
            <span className="form-hint">Disimpan secara aman dengan enkripsi bcrypt.</span>
            {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
          </div>

          <button
            type="submit"
            className="btn"
            style={{ width: '100%' }}
            disabled={submitting}
          >
            {submitting ? 'Mendaftarkan Akun...' : 'Daftar Akun'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13.5, color: 'var(--text-secondary)' }}>
          Sudah memiliki akun? <Link to="/login">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}
