const express = require('express');
const router = express.Router();
const Template = require('../models/Template');
const Paket = require('../models/Paket');
const Pelanggan = require('../models/Pelanggan');
const Pesanan = require('../models/Pesanan');
const Pembayaran = require('../models/Pembayaran');
const Undangan = require('../models/Undangan');
const Detail = require('../models/DetailUndangan');
const Mempelai = require('../models/Mempelai');
const Acara = require('../models/Acara');
const Tamu = require('../models/Tamu');
const Galeri = require('../models/Galeri');
const Ucapan = require('../models/Ucapan');
const Musik = require('../models/Musik');
const Amplop = require('../models/AmplopDigital');
const TamuAcara = require('../models/TamuAcara');

// Data untuk dashboard pengelola (hanya baca).
router.get('/data', async (req, res) => {
  try {
    const [template, paket, pelanggan, pesanan, pembayaran, undangan, tamu] =
      await Promise.all([
        Template.find().sort({ id_template: 1 }).lean(), Paket.find().lean(),
        Pelanggan.find().select('id_pelanggan nama_lengkap -_id').lean(),
        Pesanan.find().sort({ id_pesanan: 1 }).lean(),
        Pembayaran.find().sort({ id_pembayaran: 1 }).lean(),
        Undangan.find().sort({ id_undangan: 1 }).lean(),
        Tamu.find().sort({ id_tamu: 1 }).lean()
      ]);
    res.json({ template, paket, pelanggan, pesanan, pembayaran, undangan, tamu });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Preview undangan berdasarkan slug yang tersimpan di database.
router.get('/preview/:slug', async (req, res) => {
  try {
    const undangan = await Undangan.findOne({ slug_url: req.params.slug }).lean();
    if (!undangan) return res.status(404).json({ message: 'Undangan tidak ditemukan' });
    const pesanan = await Pesanan.findOne({ id_pesanan: undangan.id_pesanan }).lean();
    const detail = await Detail.findOne({ id_pesanan: undangan.id_pesanan }).lean();
    if (!detail || !pesanan) return res.status(404).json({ message: 'Detail undangan belum tersedia' });
    const [template, mempelai, acara, tamu, galeri, musik, amplop] = await Promise.all([
      Template.findOne({ id_template: pesanan.id_template }).lean(),
      Mempelai.find({ id_detail: detail.id_detail }).lean(),
      Acara.find({ id_detail: detail.id_detail }).sort({ tanggal_mulai: 1, waktu_mulai: 1 }).lean(),
      Tamu.find({ id_undangan: undangan.id_undangan }).lean(),
      Galeri.find({ id_undangan: undangan.id_undangan }).sort({ urutan: 1 }).lean(),
      detail.id_musik == null ? null : Musik.findOne({ id_musik: detail.id_musik }).lean(),
      Amplop.find({ id_undangan: undangan.id_undangan }).select('nama_bank atas_nama -_id').lean()
    ]);
    const ids = tamu.map(t => t.id_tamu);
    const ucapan = await Ucapan.find({ id_tamu: { $in: ids } }).sort({ waktu_kirim: -1 }).lean();
    const relasi = await TamuAcara.find({ id_tamu: { $in: ids }, id_acara: { $in: acara.map(a => a.id_acara) } }).lean();
    res.json({ undangan, detail, template, mempelai, acara, tamu, galeri, musik, amplop, ucapan, relasi });
  } catch (err) { res.status(500).json({ message: err.message }); }
});
module.exports = router;
