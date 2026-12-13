const mongoose = require('../db');

const UndanganSchema = new mongoose.Schema({
  id_undangan: { type: Number, required: true },
  id_pesanan: { type: Number, required: true },
  slug_url: { type: String, required: true },
  status_publikasi: { type: String, required: true },
  tanggal_terbit: { type: Date }
});

const Undangan = mongoose.model('Undangan', UndanganSchema, 'undangan');

module.exports = Undangan;
