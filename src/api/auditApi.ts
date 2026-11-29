import { api } from './apiClient';
import type { AuditLog, AuditLogFilter, AuditLogListResponse } from '../types';

// Hapus parameter yang kosong agar tidak dikirim ke backend (backend menolak nilai kosong).
function cleanParams(params: AuditLogFilter): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== ''),
  );
}

export const auditApi = {
  list: (params: AuditLogFilter) =>
    api
      .get('/audit-logs', { params: cleanParams(params) })
      .then((r) => (r.data?.data ?? r.data) as AuditLogListResponse),

  getById: (id: number) =>
    api
      .get(`/audit-logs/${id}`)
      .then((r) => (r.data?.data ?? r.data) as AuditLog),
};