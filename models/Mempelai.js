const mongoose = require('../db');

const MempelaiSchema = new mongoose.Schema({
  id_mempelai: { type: Number, required: true },
  id_detail: { type: Number, required: true },
  peran: { type: String, enum: ['pria', 'wanita'], required: true },
  nama_lengkap: { type: String, required: true },
  nama_panggilan: { type: String, required: true },
  nama_ayah: { type: String, required: true },
  nama_ibu: { type: String, required: true },
  anak_ke: { type: Number, required: true },
  alamat: { type: String, required: true },
  foto_url: { type: String },
  instagram: { type: String }
});

const Mempelai = mongoose.model('Mempelai', MempelaiSchema, 'mempelai');

module.exports = Mempelai;
