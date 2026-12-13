const mongoose = require('../db');

const PesananSchema = new mongoose.Schema({
  id_pesanan: { type: Number, required: true },
  id_pelanggan: { type: Number, required: true },
  id_template: { type: Number, required: true },
  tanggal_pesan: { type: Date, required: true },
  status_pesanan: { type: String, required: true },
  harga_pesanan: { type: Number, required: true },
  catatan_pelanggan: { type: String }
});

const Pesanan = mongoose.model('Pesanan', PesananSchema, 'pesanan');

module.exports = Pesanan;
