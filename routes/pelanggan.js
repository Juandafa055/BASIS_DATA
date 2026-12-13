const express = require('express');
const router = express.Router();
const Pelanggan = require('../models/Pelanggan');
const Pesanan = require('../models/Pesanan');

// CREATE - menambah pelanggan baru
router.post('/', async (req, res) => {
  try {
    const id = Number(req.body.id_pelanggan);
    if (!Number.isSafeInteger(id) || id < 1) {
      return res.status(400).json({ message: 'ID pelanggan tidak valid' });
    }
    if (await Pelanggan.exists({ id_pelanggan: id })) {
      return res.status(409).json({ message: 'ID pelanggan sudah digunakan' });
    }
    if (await Pelanggan.exists({ email: req.body.email })) {
      return res.status(409).json({ message: 'Email sudah digunakan' });
    }
    const pelanggan = new Pelanggan({
      id_pelanggan: id,
      nama_lengkap: req.body.nama_lengkap,
      email: req.body.email,
      no_telepon: req.body.no_telepon,
      tanggal_daftar: req.body.tanggal_daftar
    });
    await pelanggan.save();
    res.status(201).json({ message: 'Pelanggan berhasil ditambahkan', pelanggan });
  } catch (err) {
    res.status(400).json({ message: 'Gagal menambahkan pelanggan', error: err.message });
  }
});

// READ - menampilkan semua pelanggan
router.get('/', async (req, res) => {
  try {
    const pelanggan = await Pelanggan.find();
    res.json({ message: 'Data pelanggan berhasil diambil', pelanggan });
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data', error: err.message });
  }
});

// READ - menampilkan satu pelanggan berdasarkan id_pelanggan
router.get('/:id', async (req, res) => {
  try {
    const pelanggan = await Pelanggan.findOne({ id_pelanggan: Number(req.params.id) });
    if (!pelanggan) return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });
    res.json({ message: 'Pelanggan berhasil ditemukan', pelanggan });
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data', error: err.message });
  }
});

// UPDATE - mengubah data pelanggan berdasarkan id_pelanggan
router.put('/:id', async (req, res) => {
  try {
    const perubahan = {};
    for (const field of ['nama_lengkap', 'email', 'no_telepon']) {
      if (req.body[field] !== undefined) perubahan[field] = req.body[field];
    }
    if (perubahan.email && await Pelanggan.exists({
      email: perubahan.email, id_pelanggan: { $ne: Number(req.params.id) }
    })) {
      return res.status(409).json({ message: 'Email sudah digunakan' });
    }
    const pelanggan = await Pelanggan.findOneAndUpdate(
      { id_pelanggan: Number(req.params.id) },
      { $set: perubahan },
      { new: true, runValidators: true }
    );
    if (!pelanggan) return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });
    res.json({ message: 'Pelanggan berhasil diperbarui', pelanggan });
  } catch (err) {
    res.status(400).json({ message: 'Gagal memperbarui pelanggan', error: err.message });
  }
});

// DELETE - menghapus pelanggan berdasarkan id_pelanggan
router.delete('/:id', async (req, res) => {
  try {
    if (await Pesanan.exists({ id_pelanggan: Number(req.params.id) })) {
      return res.status(409).json({ message: 'Pelanggan masih memiliki pesanan' });
    }
    const pelanggan = await Pelanggan.findOneAndDelete({ id_pelanggan: Number(req.params.id) });
    if (!pelanggan) return res.status(404).json({ message: 'Pelanggan tidak ditemukan' });
    res.json({ message: 'Pelanggan berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menghapus pelanggan', error: err.message });
  }
});

module.exports = router;
