import type { Stall, User } from '../types';

export const canCreateStall = (user: User | null): boolean =>
  user?.role === 'admin' || user?.role === 'owner';

export const canEditStall = (user: User | null, stall: Stall): boolean => {
  if (!user) return false;
  if (user.role === 'admin') return true;
  if (user.role === 'owner') return stall.ownerId === user.id;
  return false;
};

export const canDeleteStall = (user: User | null): boolean =>
  user?.role === 'admin';   // sesuaikan dengan aturan backend Anda