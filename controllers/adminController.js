const User = require('../models/user');
const Booking = require('../models/Booking');
const Feedback = require('../models/Feedback');

// 1. DASHBOARD - Sagla Count
exports.getDashboard = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalBookings = await Booking.countDocuments();
        const totalFeedbacks = await Feedback.countDocuments();
        const pendingBookings = await Booking.countDocuments({ status: 'Pending' });

        res.json({ totalUsers, totalBookings, totalFeedbacks, pendingBookings });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// 2. SAGLYA BOOKINGS
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// 3. BOOKING STATUS BADALNE - Pending -> Confirmed / Cancelled
exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body; // Confirmed, Cancelled, Completed
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!booking) return res.status(404).json({ msg: 'Booking sapadli nahi!' });
        res.json({ msg: 'Status Update Zala!', booking });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// 4. BOOKING DELETE
exports.deleteBooking = async (req, res) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Booking Delete Zali!' });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// 5. SAGLE USERS
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};