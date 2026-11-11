import { AxiosError } from 'axios';

export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    // Gagal terhubung ke backend sama sekali (server mati, CORS, jaringan)
    if (!error.response) {
      return 'Tidak dapat terhubung ke server. Pastikan backend berjalan di port 3000.';
    }

    const status = error.response.status;
    const data = error.response.data as { message?: string; error?: string } | undefined;
    const serverMessage = data?.message ?? data?.error;

    switch (status) {
      case 400:
        return serverMessage ?? 'Data yang dikirim tidak valid.';
      case 401:
        return 'Sesi Anda telah berakhir. Silakan login kembali.';
      case 403:
        return 'Anda tidak memiliki akses untuk melakukan aksi ini.';
      case 404:
        return serverMessage ?? 'Data tidak ditemukan.';
      case 409:
        return serverMessage ?? 'Data sudah ada (duplikasi).';
      default:
        return serverMessage ?? `Terjadi kesalahan pada server (${status}).`;
    }
  }
  return 'Terjadi kesalahan yang tidak diketahui.';
}