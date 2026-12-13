const mongoose = require('mongoose');

// Jangan membuat collection atau index secara otomatis saat server dijalankan.
mongoose.set('autoCreate', false);
mongoose.set('autoIndex', false);

mongoose.connection.on('connected', () => {
  console.log('Berhasil terhubung ke MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('Gagal terhubung ke MongoDB:', err.message);
});

mongoose.ready = mongoose.connect('mongodb://127.0.0.1:27017/undangan_digital', {
  serverSelectionTimeoutMS: 5000
});

module.exports = mongoose;
