const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ===== TEST - HE DISLA TAR NAVIN FILE CHALU AHE =====
console.log('🔥 NAVIN INDEX.JS CHALU ZALA - 4 DEC 2026 🔥');
app.get('/api/test', (req, res) => res.json({ msg: 'NAVINAHE - Backend Navin Ahe!' }));
app.put('/api/bookings/test-status', (req, res) => res.json({ msg: 'PUT CHALTOY!' }));
// ===== TEST SAMPLA =====

// ===== PORTFOLIO =====
let portfolioPhotos = [
  { _id: '1', image: '/bridal.jpeg', title: 'Bridal Look', category: 'Bridal', price: 15000 },
  { _id: '2', image: '/bridal2.jpeg', title: 'Bridal Look', category: 'Bridal', price: 15000 },
  { _id: '3', image: '/engagement.jpeg', title: 'Engagement Look', category: 'Engagement', price: 3500 },
  { _id: '4', image: '/bridal4.jpeg', title: 'Bridal Look', category: 'Bridal', price: 15000 }
];

app.get('/api/admin/portfolio', (req, res) => {
  res.json(portfolioPhotos);
});

app.post('/api/admin/portfolio', (req, res) => {
  const { image, title, category, price } = req.body;
  if (!image) return res.status(400).json({ msg: 'Image URL pahije' });
  const newPhoto = { _id: Date.now().toString(), image, title: title || 'New Look', category: category || 'Reception', price: price || 0 };
  portfolioPhotos.unshift(newPhoto);
  res.json(newPhoto);
});

app.delete('/api/admin/portfolio/:id', (req, res) => {
  portfolioPhotos = portfolioPhotos.filter(p => p._id !== req.params.id);
  res.json({ msg: 'Deleted' });
});
// ===== PORTFOLIO SAMPLA =====

// ===== BOOKING - MI TAKLA - DIRECT FIX =====
const bookingController = require('./controllers/bookingController');
console.log('Controller madhe updateBookingStatus ahe ka?', typeof bookingController.updateBookingStatus);
app.put('/api/admin/bookings/:id/status', bookingController.updateBookingStatus);
app.patch('/api/admin/bookings/:id/status', bookingController.updateBookingStatus);
app.put('/api/bookings/:id/status', bookingController.updateBookingStatus);
app.patch('/api/bookings/:id/status', bookingController.updateBookingStatus);
// ===== MI TAKLA - SAMPLA =====

app.use('/api/admin/bookings', require('./routes/bookRoutes'));
app.use('/api/bookings', require('./routes/bookRoutes'));

app.use('/api/admin/services', require('./routes/serviceRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/feedback', require('./routes/feedbackRoutes'));
app.use('/api/packages', require('./routes/packageRoutes'));

app.get('/', (req, res) => res.send('The Samriddhi Makeover backend is running.'));

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ DB Connected');
    console.log('Database nav:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    app.listen(5001, () => console.log('Backend 5001 var chalu ahe'));
  } catch (err) {
    console.log('DB Error:', err.message);
  }
}
start();