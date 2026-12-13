const mongoose = require('../db');

const PaketSchema = new mongoose.Schema({
  id_paket: { type: Number, required: true },
  nama_paket: { type: String, required: true },
  deskripsi: { type: String },
  maks_tamu: { type: Number, required: true },
  maks_foto: { type: Number, required: true },
  fitur_musik: { type: Boolean, required: true },
  fitur_amplop: { type: Boolean, required: true },
  masa_aktif_hari: { type: Number, required: true }
});

const Paket = mongoose.model('Paket', PaketSchema, 'paket');

module.exports = Paket;
