const express = require('express');
const router = express.Router();
const Package = require('../models/Package');

router.get('/all', async (req, res) => {
    const data = await Package.find();
    res.json(data);
});

router.post('/add', async (req, res) => {
    const p = new Package(req.body);
    await p.save();
    res.json(p);
});

router.delete('/:id', async (req, res) => {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Deleted' });
});

module.exports = router; 