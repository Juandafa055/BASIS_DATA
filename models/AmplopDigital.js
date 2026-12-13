const mongoose = require('../db');

const AmplopDigitalSchema = new mongoose.Schema({
  id_amplop: { type: Number, required: true },
  id_undangan: { type: Number, required: true },
  nama_bank: { type: String, required: true },
  nomor_rekening: { type: String, required: true },
  atas_nama: { type: String, required: true }
});

const AmplopDigital = mongoose.model('AmplopDigital', AmplopDigitalSchema, 'amplop_digital');

module.exports = AmplopDigital;
