/**
 * Mock Backend Server untuk Praktikum RSI - Review Kantin
 * Port: 3000 (sesuai VITE_API_BASE_URL=http://localhost:3000/api/v1)
 * Digunakan untuk demo mandiri, pengambilan screenshot, dan pengujian cepat
 */

const http = require('http');
const url = require('url');

const PORT = 3000;

// Data Pengguna Simulasi
const users = [
  { id: 1, name: 'Admin Kantin', email: 'admin@kantin.test', passwords: ['rahasia123', 'password123', 'admin123'], role: 'admin' },
  { id: 2, name: 'Bu Tini (Owner Warung Bu Tini)', email: 'tini@kantin.test', passwords: ['rahasia123', 'password123', 'owner123'], role: 'owner' },
  { id: 3, name: 'Pak Warno (Owner)', email: 'owner@kantin.test', passwords: ['rahasia123', 'password123', 'owner123'], role: 'owner' },
  { id: 4, name: 'Bagas Pratama (Customer)', email: 'bagas@student.test', passwords: ['rahasia123', 'password123'], role: 'customer' },
  { id: 5, name: 'Rina Mahasiswa (Customer)', email: 'rina@student.test', passwords: ['rahasia123', 'password123'], role: 'customer' },
];

// Data Warung Simulasi
let stalls = [
  {
    id: 1,
    name: 'Kantin Bu Joko',
    category: 'Makanan',
    location: 'Kantin Barat Lantai 1',
    description: 'Menyajikan aneka masakan rumahan lezat, soto ayam, nasi rames, dan es teh segar.',
    ownerId: 2,
    createdAt: '2026-03-01T08:00:00Z',
    updatedAt: '2026-03-01T08:00:00Z',
  },
  {
    id: 2,
    name: 'Ayam Geprek Mas Roy',
    category: 'Makanan',
    location: 'Kantin Timur No. 04',
    description: 'Ayam krispi gurih dengan sambal bawang level 1-10 yang pedas mantap.',
    ownerId: 2,
    createdAt: '2026-03-02T09:00:00Z',
    updatedAt: '2026-03-02T09:00:00Z',
  },
  {
    id: 3,
    name: 'Kedai Kopi & Toast Mahasiswa',
    category: 'Minuman',
    location: 'Gedung Kuliah Bersama Lt. 2',
    description: 'Tempat ngopi favorit mahasiswa: Kopi Susu Aren, Matcha Latte, Roti Bakar Coklat Keju.',
    ownerId: 3,
    createdAt: '2026-03-03T10:00:00Z',
    updatedAt: '2026-03-03T10:00:00Z',
  },
  {
    id: 4,
    name: 'Snack Corner & Aneka Jus Buah',
    category: 'Snack',
    location: 'Kantin Tengah Lt. 1',
    description: 'Menjual aneka gorengan hangat, tahu walik, dimsum ayam, serta jus buah murni.',
    ownerId: 3,
    createdAt: '2026-03-04T11:00:00Z',
    updatedAt: '2026-03-04T11:00:00Z',
  },
  {
    id: 5,
    name: 'Mie Ayam & Bakso Pak Joko',
    category: 'Makanan',
    location: 'Kantin Barat Lt. 1 No. 08',
    description: 'Mie ayam kenyal dengan kuah kaldu sapi kaya rempah dan bakso urat.',
    ownerId: 2,
    createdAt: '2026-03-05T12:00:00Z',
    updatedAt: '2026-03-05T12:00:00Z',
  },
];

// Data Menu Simulasi
const menus = {
  1: [
    { id: 101, stallId: 1, name: 'Nasi Rames Komplit', price: 15000, category: 'Makanan', isAvailable: true },
    { id: 102, stallId: 1, name: 'Soto Ayam Lamongan', price: 13000, category: 'Makanan', isAvailable: true },
    { id: 103, stallId: 1, name: 'Es Teh Manis', price: 4000, category: 'Minuman', isAvailable: true },
  ],
  2: [
    { id: 201, stallId: 2, name: 'Paket Ayam Geprek Sambal Bawang + Es Teh', price: 17000, category: 'Makanan', isAvailable: true },
    { id: 202, stallId: 2, name: 'Ayam Geprek Keju Mozzarella', price: 22000, category: 'Makanan', isAvailable: true },
  ],
  3: [
    { id: 301, stallId: 3, name: 'Kopi Susu Gula Aren RSI', price: 12000, category: 'Minuman', isAvailable: true },
    { id: 302, stallId: 3, name: 'Toast Roti Bakar Coklat Keju', price: 10000, category: 'Snack', isAvailable: true },
  ],
  4: [
    { id: 401, stallId: 4, name: 'Jus Alpukat Susu Cokelat', price: 10000, category: 'Minuman', isAvailable: true },
    { id: 402, stallId: 4, name: 'Tahu Walik Krispi Sambal Kecap (5 pcs)', price: 8000, category: 'Snack', isAvailable: true },
  ],
  5: [
    { id: 501, stallId: 5, name: 'Mie Ayam Bakso Spesial', price: 16000, category: 'Makanan', isAvailable: true },
    { id: 502, stallId: 5, name: 'Bakso Urat Kuah Pedas', price: 15000, category: 'Makanan', isAvailable: true },
  ],
};

function sendJSON(res, statusCode, body) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(body));
}

function parseAuthToken(req) {
  const auth = req.headers['authorization'];
  if (!auth || !auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7).trim();
  // token simulasi format: "mock-token-<id>"
  const match = token.match(/^mock-token-(\d+)$/);
  if (match) {
    const userId = Number(match[1]);
    return users.find((u) => u.id === userId) || null;
  }
  // token fallback jika user login dengan token buatan
  return users.find((u) => u.email === token) || users[0];
}

const server = http.createServer((req, res) => {
  // Handle CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    return res.end();
  }

  const parsedUrl = url.parse(req.url, true);
  let pathname = parsedUrl.pathname;
  // Normalisasi path jika ada prefix /api/v1
  if (pathname.startsWith('/api/v1/')) {
    pathname = pathname.replace('/api/v1', '');
  }

  const chunks = [];
  req.on('data', (chunk) => chunks.push(chunk));
  req.on('end', () => {
    let body = {};
    if (chunks.length > 0) {
      try {
        body = JSON.parse(Buffer.concat(chunks).toString());
      } catch (e) {
        // ignore parse error
      }
    }

    // 1. POST /auth/register
    if (req.method === 'POST' && pathname === '/auth/register') {
      const { name, email, password } = body;
      if (!name || !email || !password || password.length < 8) {
        return sendJSON(res, 400, {
          status: 'error',
          message: 'Validasi gagal: password minimal 8 karakter dan semua field wajib diisi',
        });
      }
      const existing = users.find((u) => u.email === email);
      if (existing) {
        return sendJSON(res, 409, { status: 'error', message: 'Email sudah terdaftar' });
      }
      const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        role: 'customer',
      };
      users.push(newUser);
      return sendJSON(res, 201, {
        status: 'success',
        message: 'Registrasi berhasil',
        data: {
          user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
          token: `mock-token-${newUser.id}`,
        },
      });
    }

    // 2. POST /auth/login
    if (req.method === 'POST' && pathname === '/auth/login') {
      const email = (body.email || '').trim().toLowerCase();
      const password = (body.password || '').trim();
      const user = users.find(
        (u) =>
          u.email.toLowerCase() === email &&
          (u.password === password || (u.passwords && u.passwords.includes(password)))
      );
      if (!user) {
        return sendJSON(res, 401, { status: 'error', message: 'Kredensial login tidak valid' });
      }
      return sendJSON(res, 200, {
        status: 'success',
        message: 'Login berhasil',
        data: {
          token: `mock-token-${user.id}`,
          user: { id: user.id, name: user.name, email: user.email, role: user.role },
        },
      });
    }

    // 3. GET /auth/me
    if (req.method === 'GET' && pathname === '/auth/me') {
      const currentUser = parseAuthToken(req);
      if (!currentUser) {
        return sendJSON(res, 401, { status: 'error', message: 'Token tidak valid atau telah kedaluwarsa' });
      }
      return sendJSON(res, 200, {
        status: 'success',
        data: {
          id: currentUser.id,
          name: currentUser.name,
          email: currentUser.email,
          role: currentUser.role,
        },
      });
    }

    // 4. GET /stalls (List stalls with search, category, pagination)
    if (req.method === 'GET' && pathname === '/stalls') {
      const { search = '', category = '', page = '1', limit = '6' } = parsedUrl.query;
      let filtered = [...stalls];

      if (category) {
        filtered = filtered.filter((s) => s.category.toLowerCase() === category.toLowerCase());
      }
      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(
          (s) => s.name.toLowerCase().includes(q) || (s.location && s.location.toLowerCase().includes(q))
        );
      }

      const p = Math.max(1, parseInt(page, 10) || 1);
      const l = Math.max(1, parseInt(limit, 10) || 6);
      const total = filtered.length;
      const start = (p - 1) * l;
      const pagedData = filtered.slice(start, start + l);

      return sendJSON(res, 200, {
        status: 'success',
        data: pagedData,
        meta: {
          page: p,
          limit: l,
          total,
          totalPages: Math.ceil(total / l),
        },
      });
    }

    // 5. GET /stalls/:id/menus
    const menuMatch = pathname.match(/^\/stalls\/(\d+)\/menus$/);
    if (req.method === 'GET' && menuMatch) {
      const stallId = Number(menuMatch[1]);
      const list = menus[stallId] || [];
      return sendJSON(res, 200, {
        status: 'success',
        data: list,
      });
    }

    // 6. GET /stalls/:id (Detail stall)
    const detailMatch = pathname.match(/^\/stalls\/(\d+)$/);
    if (req.method === 'GET' && detailMatch) {
      const stallId = Number(detailMatch[1]);
      const stall = stalls.find((s) => s.id === stallId);
      if (!stall) {
        return sendJSON(res, 404, { status: 'error', message: 'Warung tidak ditemukan' });
      }
      return sendJSON(res, 200, {
        status: 'success',
        data: stall,
      });
    }

    // 7. POST /stalls (Create stall - Admin & Owner)
    if (req.method === 'POST' && pathname === '/stalls') {
      const currentUser = parseAuthToken(req);
      if (!currentUser) {
        return sendJSON(res, 401, { status: 'error', message: 'Silakan login terlebih dahulu' });
      }
      if (currentUser.role !== 'admin' && currentUser.role !== 'owner') {
        return sendJSON(res, 403, { status: 'error', message: 'Akses ditolak: role tidak memiliki wewenang membuat warung' });
      }
      const { name, category, location, description } = body;
      if (!name || name.trim().length < 3) {
        return sendJSON(res, 400, { status: 'error', message: 'Nama warung minimal 3 karakter' });
      }
      const newStall = {
        id: stalls.length ? Math.max(...stalls.map((s) => s.id)) + 1 : 1,
        name: name.trim(),
        category: category || 'Makanan',
        location: location || '',
        description: description || '',
        ownerId: currentUser.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      stalls.unshift(newStall);
      return sendJSON(res, 201, {
        status: 'success',
        message: 'Warung berhasil dibuat',
        data: newStall,
      });
    }

    // 8. PUT /stalls/:id (Update stall - Admin or Owner pemilik)
    if (req.method === 'PUT' && detailMatch) {
      const stallId = Number(detailMatch[1]);
      const currentUser = parseAuthToken(req);
      if (!currentUser) {
        return sendJSON(res, 401, { status: 'error', message: 'Silakan login terlebih dahulu' });
      }
      const stall = stalls.find((s) => s.id === stallId);
      if (!stall) {
        return sendJSON(res, 404, { status: 'error', message: 'Warung tidak ditemukan' });
      }
      if (currentUser.role !== 'admin' && stall.ownerId !== currentUser.id) {
        return sendJSON(res, 403, { status: 'error', message: 'Akses ditolak: Anda bukan pemilik warung ini' });
      }
      const { name, category, location, description } = body;
      if (name) stall.name = name.trim();
      if (category !== undefined) stall.category = category;
      if (location !== undefined) stall.location = location;
      if (description !== undefined) stall.description = description;
      stall.updatedAt = new Date().toISOString();

      return sendJSON(res, 200, {
        status: 'success',
        message: 'Data warung berhasil diperbarui',
        data: stall,
      });
    }

    // 9. DELETE /stalls/:id (Delete stall - Admin only)
    if (req.method === 'DELETE' && detailMatch) {
      const stallId = Number(detailMatch[1]);
      const currentUser = parseAuthToken(req);
      if (!currentUser) {
        return sendJSON(res, 401, { status: 'error', message: 'Silakan login terlebih dahulu' });
      }
      if (currentUser.role !== 'admin') {
        return sendJSON(res, 403, { status: 'error', message: 'Akses ditolak: Hanya Admin yang dapat menghapus data warung' });
      }
      const index = stalls.findIndex((s) => s.id === stallId);
      if (index === -1) {
        return sendJSON(res, 404, { status: 'error', message: 'Warung tidak ditemukan' });
      }
      const removed = stalls.splice(index, 1)[0];
      return sendJSON(res, 200, {
        status: 'success',
        message: 'Warung berhasil dihapus',
        data: removed,
      });
    }

    // 404 Route Not Found
    return sendJSON(res, 404, { status: 'error', message: 'Endpoint tidak ditemukan' });
  });
});

server.listen(PORT, () => {
  console.log(`[MOCK BACKEND] Berjalan pada http://localhost:${PORT}`);
  console.log(`- GET    /api/v1/stalls`);
  console.log(`- GET    /api/v1/stalls/:id`);
  console.log(`- POST   /api/v1/stalls`);
  console.log(`- PUT    /api/v1/stalls/:id`);
  console.log(`- DELETE /api/v1/stalls/:id`);
  console.log(`- POST   /api/v1/auth/login`);
  console.log(`- POST   /api/v1/auth/register`);
  console.log(`- GET    /api/v1/auth/me`);
});
