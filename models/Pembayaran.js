const mongoose = require('../db');

const PembayaranSchema = new mongoose.Schema({
  id_pembayaran: { type: Number, required: true },
  id_pesanan: { type: Number, required: true },
  id_rekening: { type: Number },
  nominal: { type: Number, required: true },
  metode_pembayaran: { type: String, required: true },
  waktu_bayar: { type: Date, required: true },
  status_verifikasi: { type: String, required: true },
  bukti_bayar_url: { type: String }
});

const Pembayaran = mongoose.model('Pembayaran', PembayaranSchema, 'pembayaran');

module.exports = Pembayaran;
