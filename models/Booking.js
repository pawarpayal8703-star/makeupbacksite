const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: { type: String }, // <-- ObjectId chya jagi String kela!
    name: { type: String, required: true },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    message: { type: String },
    status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);