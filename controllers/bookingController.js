const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
    try {
        console.log('BOOKING ALA:', req.body);
        const booking = new Booking(req.body);
        await booking.save();
        console.log('BOOKING SAVE ZALA:', booking._id);
        res.status(201).json(booking);
    } catch (err) {
        console.log('BOOKING ERROR:', err.message);
        res.status(400).json({ msg: err.message });
    }
};

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// ===== HA CH MAIN AHE =====
exports.updateBookingStatus = async (req, res) => {
    try {
        console.log('STATUS UPDATE:', req.params.id, req.body.status);
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        if (!booking) return res.status(404).json({ msg: 'Booking not found.' });
        res.json(booking);
    } catch (err) {
        console.log('STATUS ERROR:', err.message);
        res.status(500).json({ msg: err.message });
    }
};

exports.deleteBooking = async (req, res) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Deleted' });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};