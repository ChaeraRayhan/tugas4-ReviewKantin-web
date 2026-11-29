import { useEffect, useState } from 'react';
import { auditApi } from '../api/auditApi';
import { getErrorMessage } from '../utils/errorMessage';
import { StateMessage } from './StateMessage';
import type { AuditLog } from '../types';

interface Props {
  id: number;
  onClose: () => void;
}

export function AuditDetailModal({ id, onClose }: Props) {
  const [item, setItem] = useState<AuditLog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);
    auditApi
      .getById(id)
      .then((res) => { if (!cancelled) setItem(res); })
      .catch((err) => { if (!cancelled) setError(getErrorMessage(err)); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  const meta = (item?.metadata ?? {}) as Record<string, unknown>;
  const metaObject = typeof meta === 'object' && meta !== null ? meta : {};

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Detail Audit #{id}</h2>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Tutup
          </button>
        </div>

        {isLoading && <StateMessage type="loading" message="Memuat detail..." />}
        {!isLoading && error && <StateMessage type="error" message={error} />}

        {!isLoading && !error && item && (
          <div className="modal-body">
            <table className="detail-table">
              <tbody>
                <tr><th>Aksi</th><td>{item.action}</td></tr>
                <tr><th>Waktu</th><td>{new Date(item.createdAt).toLocaleString('id-ID')}</td></tr>
                <tr><th>Pengguna</th><td>{item.userName} ({item.userEmail})</td></tr>
                <tr><th>User ID</th><td>{item.userId}</td></tr>
                <tr><th>Target</th><td>{item.targetTable} #{item.targetId}</td></tr>
                <tr><th>Role</th><td>{String(metaObject.role ?? '-')}</td></tr>
                <tr><th>IP Address</th><td>{String(metaObject.ip_address ?? '-')}</td></tr>
                <tr><th>User Agent</th><td className="wrap">{String(metaObject.user_agent ?? '-')}</td></tr>
                <tr><th>Result</th><td>{String(metaObject.result ?? '-')}</td></tr>
              </tbody>
            </table>

            <h3>Metadata lengkap</h3>
            <pre className="json-box">{JSON.stringify(item.metadata, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}