const mongoose = require('mongoose');

const PackageSchema = new mongoose.Schema({
    name: String,
    price: Number,
    desc: String,
    emoji: { type: String, default: '🎁' }
});

module.exports = mongoose.model('Package', PackageSchema);