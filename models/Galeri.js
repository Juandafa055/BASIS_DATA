const mongoose = require('../db');

const GaleriSchema = new mongoose.Schema({
  id_galeri: { type: Number, required: true },
  id_undangan: { type: Number, required: true },
  foto_url: { type: String, required: true },
  keterangan: { type: String },
  urutan: { type: Number, required: true }
});

const Galeri = mongoose.model('Galeri', GaleriSchema, 'galeri');

module.exports = Galeri;
