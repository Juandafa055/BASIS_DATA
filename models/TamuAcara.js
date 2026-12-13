const mongoose = require('../db');

const TamuAcaraSchema = new mongoose.Schema({
  id_tamu: { type: Number, required: true },
  id_acara: { type: Number, required: true }
});

const TamuAcara = mongoose.model('TamuAcara', TamuAcaraSchema, 'tamu_acara');

module.exports = TamuAcara;
