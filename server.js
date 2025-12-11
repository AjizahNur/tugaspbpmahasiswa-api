// server.js

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware untuk mengurai body permintaan JSON (penting untuk POST)
app.use(express.json());

// 4. Contoh Data: Buat array mahasiswa sebagai data awal
let mahasiswa = [
    { nim: '123', nama: 'Alice' },
    { nim: '456', nama: 'Bob' }
];

// GET /mahasiswa: Mengembalikan daftar mahasiswa
app.get('/mahasiswa', (req, res) => {
    console.log('Permintaan GET /mahasiswa diterima.');
    // Mengirim array mahasiswa sebagai respons
    res.status(200).json(mahasiswa);
});

// POST /mahasiswa: Menambahkan mahasiswa baru (dari body permintaan)
app.post('/mahasiswa', (req, res) => {
    console.log('Permintaan POST /mahasiswa diterima. Body:', req.body);
    
    const newMahasiswa = req.body; // Ambil data dari body
    
    // Validasi data (pastikan nim dan nama ada)
    if (!newMahasiswa.nim || !newMahasiswa.nama) {
        return res.status(400).json({ message: 'NIM dan Nama diperlukan!' });
    }
    
    // Periksa apakah NIM sudah ada (opsional tapi baik)
    const existingMahasiswa = mahasiswa.find(m => m.nim === newMahasiswa.nim);
    if (existingMahasiswa) {
        return res.status(409).json({ message: `Mahasiswa dengan NIM ${newMahasiswa.nim} sudah ada.` });
    }

    // Tambahkan mahasiswa baru ke array
    mahasiswa.push(newMahasiswa);
    
    // Kirim respons sukses
    res.status(201).json({ 
        message: 'Mahasiswa berhasil ditambahkan', 
        data: newMahasiswa 
    });
});

// DELETE /mahasiswa/:nim: Menghapus mahasiswa berdasarkan NIM
app.delete('/mahasiswa/:nim', (req, res) => {
    const nimToDelete = req.params.nim; // Ambil NIM dari parameter URL
    console.log(`Permintaan DELETE /mahasiswa/${nimToDelete} diterima.`);

    // Cari indeks mahasiswa yang akan dihapus
    const initialLength = mahasiswa.length;
    
    // Filter array: simpan semua mahasiswa yang NIM-nya TIDAK sama dengan nimToDelete
    mahasiswa = mahasiswa.filter(m => m.nim !== nimToDelete);
    
    // Periksa apakah ada data yang terhapus
    if (mahasiswa.length < initialLength) {
        // Data berhasil dihapus
        res.status(200).json({ 
            message: `Mahasiswa dengan NIM ${nimToDelete} berhasil dihapus.`,
            remaining: mahasiswa.length
        });
    } else {
        // Tidak ada mahasiswa dengan NIM tersebut ditemukan
        res.status(404).json({ 
            message: `Mahasiswa dengan NIM ${nimToDelete} tidak ditemukan.` 
        });
    }
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});