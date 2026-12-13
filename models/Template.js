const mongoose = require('../db');

const TemplateSchema = new mongoose.Schema({
  id_template: { type: Number, required: true },
  id_paket: { type: Number },
  nama_template: { type: String, required: true },
  kategori: { type: String, required: true },
  harga: { type: Number, required: true },
  status_aktif: { type: Boolean, required: true },
  preview_url: { type: String },
  tags: { type: [String] }
});

const Template = mongoose.model('Template', TemplateSchema, 'template');

module.exports = Template;
