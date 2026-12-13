const express = require('express');
const router = express.Router();
const Pesanan = require('../models/Pesanan');
const Tamu = require('../models/Tamu');
const Pembayaran = require('../models/Pembayaran');

// 1. Template yang paling banyak dipesan
async function getTemplateTerlaris() {
  return Pesanan.aggregate([
    { $group: { _id: '$id_template', jumlah_pesanan: { $sum: 1 } } },
    { $sort: { jumlah_pesanan: -1, _id: 1 } },
    { $lookup: { from: 'template', localField: '_id', foreignField: 'id_template', as: 'template_info' } },
    { $project: {
      _id: 0,
      id_template: '$_id',
      nama_template: { $reduce: { input: { $setUnion: ['$template_info.nama_template', []] }, initialValue: '', in: { $concat: ['$$value', { $cond: [{ $eq: ['$$value', ''] }, '', ' / '] }, '$$this'] } } },
      jumlah_pesanan: 1,
      jumlah_dokumen_template: { $size: '$template_info' }
    } }
  ]);
}

// 2. Jumlah tamu di setiap undangan
async function getTamuPerUndangan() {
  return Tamu.aggregate([
    { $group: { _id: '$id_undangan', jumlah_tamu: { $sum: 1 } } },
    { $lookup: { from: 'undangan', localField: '_id', foreignField: 'id_undangan', as: 'undangan_info' } },
    { $unwind: '$undangan_info' },
    { $project: { _id: 0, slug_url: '$undangan_info.slug_url', jumlah_tamu: 1 } }
  ]);
}

// 3. Rekap status RSVP tamu
async function getStatusRsvp() {
  return Tamu.aggregate([
    { $group: { _id: '$status_rsvp', jumlah: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]);
}

// 4. Total pembayaran terverifikasi per rekening
async function getTotalPerRekening() {
  return Pembayaran.aggregate([
    { $match: { status_verifikasi: 'terverifikasi' } },
    { $group: { _id: '$id_rekening', total_masuk: { $sum: '$nominal' } } },
    { $lookup: { from: 'rekening', localField: '_id', foreignField: 'id_rekening', as: 'rekening_info' } },
    { $unwind: '$rekening_info' },
    { $project: { _id: 0, nama_bank: '$rekening_info.nama_bank', total_masuk: 1 } }
  ]);
}

// Route utama aggregation: /api/aggregations/:type
router.get('/:type', async (req, res) => {
  try {
    let result;
    switch (req.params.type) {
      case 'templateTerlaris':
        result = await getTemplateTerlaris();
        break;
      case 'tamuPerUndangan':
        result = await getTamuPerUndangan();
        break;
      case 'statusRsvp':
        result = await getStatusRsvp();
        break;
      case 'totalPerRekening':
        result = await getTotalPerRekening();
        break;
      default:
        return res.status(400).json({ message: 'Jenis aggregation tidak dikenal' });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Terjadi kesalahan aggregation', error: err.message });
  }
});

module.exports = router;
