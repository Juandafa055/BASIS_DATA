const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('./db');
const pelangganRoutes = require('./routes/pelanggan');
const aggregationRoutes = require('./routes/aggregations');
const undanganRoutes = require('./routes/undangan');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/pelanggan', pelangganRoutes);
app.use('/api/aggregations', aggregationRoutes);
app.use('/api/undangan', undanganRoutes);

mongoose.ready.then(() => {
  const server = app.listen(PORT, '127.0.0.1', () => {
    console.log('Server berjalan di http://localhost:' + PORT);
  });
  server.on('error', async (err) => {
    console.error(err.message);
    await mongoose.disconnect();
    process.exitCode = 1;
  });
}).catch((err) => {
  console.error('Server tidak dijalankan:', err.message);
  process.exitCode = 1;
});
