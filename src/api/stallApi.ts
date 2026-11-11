import { api } from './apiClient';
import type { Stall, StallInput, StallListParams, StallListResponse, MenuItem } from '../types';

export const stallApi = {
  // GET /stalls?search=&category=&page=&limit=
  list: (params: StallListParams) =>
    api.get('/stalls', { params }).then((r) => {
      const res = r.data;
      if (res && res.data && res.meta) {
        return { data: res.data as Stall[], meta: res.meta };
      }
      return res as StallListResponse;
    }),

  // GET /stalls/:id  (path parameter)
  getById: (id: number) =>
    api.get(`/stalls/${id}`).then((r) => {
      const res = r.data;
      return (res?.data ?? res) as Stall;
    }),

  // GET /stalls/:id/menus
  getMenus: (id: number) =>
    api.get(`/stalls/${id}/menus`).then((r) => {
      const res = r.data;
      return (res?.data ?? res) as MenuItem[];
    }),

  // POST /stalls  (request body)
  create: (input: StallInput) =>
    api.post('/stalls', input).then((r) => {
      const res = r.data;
      return (res?.data ?? res) as Stall;
    }),

  // PUT /stalls/:id
  update: (id: number, input: Partial<StallInput>) =>
    api.put(`/stalls/${id}`, input).then((r) => {
      const res = r.data;
      return (res?.data ?? res) as Stall;
    }),

  // DELETE /stalls/:id
  remove: (id: number) =>
    api.delete(`/stalls/${id}`).then((r) => {
      const res = r.data;
      return (res?.data ?? res) as Stall;
    }),
};
