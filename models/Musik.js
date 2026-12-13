const mongoose = require('../db');

const MusikSchema = new mongoose.Schema({
  id_musik: { type: Number, required: true },
  judul_lagu: { type: String, required: true },
  penyanyi: { type: String, required: true },
  file_url: { type: String, required: true },
  durasi_detik: { type: Number, required: true }
});

const Musik = mongoose.model('Musik', MusikSchema, 'musik');

module.exports = Musik;
