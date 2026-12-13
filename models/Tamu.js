const mongoose = require('../db');

const TamuSchema = new mongoose.Schema({
  id_tamu: { type: Number, required: true },
  id_undangan: { type: Number, required: true },
  nama_tamu: { type: String, required: true },
  kode_tamu: { type: String, required: true },
  status_rsvp: { type: String, required: true },
  jumlah_hadir: { type: Number, required: true }
});

const Tamu = mongoose.model('Tamu', TamuSchema, 'tamu');

module.exports = Tamu;
