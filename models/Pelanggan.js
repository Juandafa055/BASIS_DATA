const mongoose = require('../db');

const PelangganSchema = new mongoose.Schema({
  id_pelanggan: { type: Number, required: true },
  nama_lengkap: { type: String, required: true },
  email: { type: String, required: true },
  no_telepon: { type: String, required: true },
  tanggal_daftar: { type: Date, default: Date.now }
});

const Pelanggan = mongoose.model('Pelanggan', PelangganSchema, 'pelanggan');

module.exports = Pelanggan;
