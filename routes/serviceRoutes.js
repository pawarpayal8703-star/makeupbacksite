const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const serviceSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String
});

const Service = mongoose.model('Service', serviceSchema);

router.get('/', async (req, res) => {
    const data = await Service.find();
    res.json(data);
});

router.post('/', async (req, res) => {
    const s = new Service(req.body);
    await s.save();
    res.json(s);
});

router.delete('/:id', async (req, res) => {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
});

router.put('/:id', async (req, res) => {
    await Service.findByIdAndUpdate(req.params.id, req.body);
    res.json({ ok: true });
});

module.exports = router;