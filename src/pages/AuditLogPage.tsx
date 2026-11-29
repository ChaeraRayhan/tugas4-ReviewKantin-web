import { useEffect, useState, type FormEvent } from 'react';
import { auditApi } from '../api/auditApi';
import { getErrorMessage } from '../utils/errorMessage';
import { StateMessage } from '../components/StateMessage';
import { AuditDetailModal } from '../components/AuditDetailModal';
import type { AuditLogFilter, AuditLogListResponse } from '../types';

// Daftar aksi yang dikenal. Tambahkan jika Anda menambah aksi audit lain.
const ACTIONS = ['', 'LOGIN', 'LOGOUT'];

const emptyDraft = {
  action: '',
  targetTable: '',
  targetId: '',
  userId: '',
  from: '',
  to: '',
};

export default function AuditLogPage() {
  // draft: isi form. applied: filter yang benar-benar dikirim ke backend.
  const [draft, setDraft] = useState(emptyDraft);
  const [applied, setApplied] = useState<AuditLogFilter>({});
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [data, setData] = useState<AuditLogListResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);
    auditApi
      .list({ ...applied, page, pageSize })
      .then((res) => { if (!cancelled) setData(res); })
      .catch((err) => { if (!cancelled) setError(getErrorMessage(err)); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, [applied, page, pageSize, reloadKey]);

  const applyFilter = (e: FormEvent) => {
    e.preventDefault();
    setPage(1);
    setApplied({
      action: draft.action || undefined,
      targetTable: draft.targetTable.trim() || undefined,
      targetId: draft.targetId ? Number(draft.targetId) : undefined,
      userId: draft.userId ? Number(draft.userId) : undefined,
      from: draft.from || undefined,
      to: draft.to || undefined,
    });
  };

  const resetFilter = () => {
    setDraft(emptyDraft);
    setPage(1);
    setApplied({});
  };

  const totalPages = data?.pagination.totalPages ?? 0;
  const items = data?.items ?? [];

  return (
    <section>
      <h1>Audit Log</h1>

      <form className="toolbar audit-filter" onSubmit={applyFilter}>
        <select value={draft.action} onChange={(e) => setDraft({ ...draft, action: e.target.value })}>
          {ACTIONS.map((a) => (
            <option key={a} value={a}>{a || 'Semua aksi'}</option>
          ))}
        </select>
        <input
          placeholder="Target tabel (mis. USERS)"
          value={draft.targetTable}
          onChange={(e) => setDraft({ ...draft, targetTable: e.target.value })}
        />
        <input
          type="number"
          min={1}
          placeholder="targetId"
          value={draft.targetId}
          onChange={(e) => setDraft({ ...draft, targetId: e.target.value })}
        />
        <input
          type="number"
          min={1}
          placeholder="userId"
          value={draft.userId}
          onChange={(e) => setDraft({ ...draft, userId: e.target.value })}
        />
        <input type="date" value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} />
        <input type="date" value={draft.to} onChange={(e) => setDraft({ ...draft, to: e.target.value })} />
        <button className="btn" type="submit">Terapkan</button>
        <button className="btn btn-secondary" type="button" onClick={resetFilter}>Reset</button>
      </form>

      {isLoading && <StateMessage type="loading" message="Memuat audit log..." />}

      {!isLoading && error && (
        <StateMessage type="error" message={error} onRetry={() => setReloadKey((k) => k + 1)} />
      )}

      {!isLoading && !error && items.length === 0 && (
        <StateMessage type="empty" message="Tidak ada catatan audit yang sesuai filter." />
      )}

      {!isLoading && !error && items.length > 0 && (
        <>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Waktu</th>
                  <th>Pengguna</th>
                  <th>Aksi</th>
                  <th>Target</th>
                  <th>Result</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((row) => {
                  const meta = (typeof row.metadata === 'object' && row.metadata !== null
                    ? row.metadata
                    : {}) as Record<string, unknown>;
                  return (
                    <tr key={row.id}>
                      <td>{row.id}</td>
                      <td>{new Date(row.createdAt).toLocaleString('id-ID')}</td>
                      <td>{row.userName}<br /><small>{row.userEmail}</small></td>
                      <td><span className="role-pill">{row.action}</span></td>
                      <td>{row.targetTable} #{row.targetId}</td>
                      <td>{String(meta.result ?? '-')}</td>
                      <td>
                        <button className="btn btn-sm" onClick={() => setSelectedId(row.id)}>Detail</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
              {[10, 20, 50].map((n) => (
                <option key={n} value={n}>{n} per halaman</option>
              ))}
            </select>
            <button className="btn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              Sebelumnya
            </button>
            <span>Halaman {page} dari {totalPages} (total {data?.pagination.total} catatan)</span>
            <button className="btn" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
              Berikutnya
            </button>
          </div>
        </>
      )}

      {selectedId !== null && (
        <AuditDetailModal id={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </section>
  );
}