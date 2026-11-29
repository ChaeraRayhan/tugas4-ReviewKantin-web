import { api } from './apiClient';
import type { User, LoginResponse, RegisterPayload, LoginPayload } from '../types';

export const authApi = {
  register: (payload: RegisterPayload) =>
    api.post('/auth/register', payload).then((r) => {
      const res = r.data;
      const data = res?.data ?? res;
      return (data?.user ?? data) as User;
    }),

  login: (payload: LoginPayload) =>
    api.post('/auth/login', payload).then((r) => {
      const res = r.data;
      const data = res?.data ?? res;
      return data as LoginResponse;
    }),

  me: () =>
    api.get('/auth/me').then((r) => {
      const res = r.data;
      const data = res?.data ?? res;
      return (data?.user ?? data) as User;
    }),
  logout: () => api.post('/auth/logout').then((r) => r.data),
};