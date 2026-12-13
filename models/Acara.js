const mongoose = require('../db');

const AcaraSchema = new mongoose.Schema({
  id_acara: { type: Number, required: true },
  id_detail: { type: Number, required: true },
  jenis_acara: { type: String, required: true },
  tanggal_mulai: { type: Date, required: true },
  waktu_mulai: { type: String, required: true },
  lokasi: { type: String, required: true },
  alamat: { type: String, required: true },
  link_maps: { type: String }
});

const Acara = mongoose.model('Acara', AcaraSchema, 'acara');

module.exports = Acara;
