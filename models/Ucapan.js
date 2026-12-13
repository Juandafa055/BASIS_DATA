const mongoose = require('../db');

const UcapanSchema = new mongoose.Schema({
  id_ucapan: { type: Number, required: true },
  id_tamu: { type: Number, required: true },
  isi_ucapan: { type: String, required: true },
  waktu_kirim: { type: Date, required: true }
});

const Ucapan = mongoose.model('Ucapan', UcapanSchema, 'ucapan');

module.exports = Ucapan;
