const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// ADMIN LOGIN - Tujha Juna Valach!
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === 'admin' && password === 'admin123') {
        return res.json({ msg: 'Admin Login Successful!', role: 'admin' });
    } else {
        return res.status(401).json({ msg: 'Admin Login Failed! Wrong Username / Password' });
    }
});

// --- NAVIN ADD KARAYCHA ---
router.get('/dashboard', adminController.getDashboard);
router.get('/bookings', adminController.getAllBookings);
router.put('/bookings/:id', adminController.updateBookingStatus);
router.delete('/bookings/:id', adminController.deleteBooking);
router.get('/users', adminController.getAllUsers);

module.exports = router;