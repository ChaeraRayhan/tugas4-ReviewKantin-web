interface Props {
  type: 'loading' | 'empty' | 'error' | 'forbidden';
  message: string;
  onRetry?: () => void;
  onReset?: () => void;
}

export function StateMessage({ type, message, onRetry, onReset }: Props) {
  if (type === 'loading') {
    return (
      <div className="state-container">
        <div className="spinner" />
        <h3 className="state-title">Sedang Memuat Data...</h3>
        <p className="state-desc">{message}</p>
      </div>
    );
  }

  if (type === 'empty') {
    return (
      <div className="state-container">
        <div className="state-icon">🍗</div>
        <h3 className="state-title">Data Tidak Ditemukan</h3>
        <p className="state-desc">{message}</p>
        {onReset && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={onReset}>
            Reset Filter & Pencarian
          </button>
        )}
      </div>
    );
  }

  if (type === 'forbidden') {
    return (
      <div className="state-container" style={{ borderColor: 'var(--warning)' }}>
        <div className="state-icon">🛡️</div>
        <h3 className="state-title" style={{ color: 'var(--warning)' }}>
          Akses Ditolak (403 Forbidden)
        </h3>
        <p className="state-desc">{message}</p>
      </div>
    );
  }

  return (
    <div className="state-container" style={{ borderColor: 'var(--danger)' }}>
      <div className="state-icon">⚠️</div>
      <h3 className="state-title" style={{ color: 'var(--danger)' }}>
        Gagal Memuat Permintaan
      </h3>
      <p className="state-desc">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary btn-sm" onClick={onRetry}>
          🔄 Coba Lagi
        </button>
      )}
    </div>
  );
}
