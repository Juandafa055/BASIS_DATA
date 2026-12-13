const mongoose = require('../db');

const DetailUndanganSchema = new mongoose.Schema({
  id_detail: { type: Number, required: true },
  id_pesanan: { type: Number, required: true },
  id_musik: { type: Number },
  foto_cover_url: { type: String },
  cerita_singkat: { type: String }
});

const DetailUndangan = mongoose.model('DetailUndangan', DetailUndanganSchema, 'detail_undangan');

module.exports = DetailUndangan;
