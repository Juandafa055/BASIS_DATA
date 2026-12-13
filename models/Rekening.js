const mongoose = require('../db');

const RekeningSchema = new mongoose.Schema({
  id_rekening: { type: Number, required: true },
  nama_bank: { type: String, required: true },
  nomor_rekening: { type: String, required: true },
  atas_nama: { type: String, required: true },
  status_aktif: { type: Boolean, required: true }
});

const Rekening = mongoose.model('Rekening', RekeningSchema, 'rekening');

module.exports = Rekening;
