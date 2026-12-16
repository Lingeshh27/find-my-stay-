const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const hotelRoutes = require('./routes/hotelRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api/hotels', hotelRoutes);

app.get('/', (req, res) => res.json({ message: 'Hotel API running 🚀' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Server error' });
});

app.listen(PORT, () => console.log(`🚀 Server running: http://localhost:${PORT}`));