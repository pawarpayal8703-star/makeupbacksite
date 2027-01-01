const Feedback = require('../models/Feedback');

// User ne feedback dyaycha
exports.addFeedback = async (req, res) => {
    try {
        const { name, message, rating, userId } = req.body;
        if (!name || !message) {
            return res.status(400).json({ msg: 'Nav aani Message bhara!' });
        }
        const newFeedback = new Feedback({ name, message, rating, userId });
        await newFeedback.save();
        res.status(201).json({ msg: 'Feedback Dhanyavad! ❤️', feedback: newFeedback });
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: 'Server Error' });
    }
};

// Sagla feedback baghaycha - Home page var dakhavayla
exports.getAllFeedback = async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ createdAt: -1 });
        res.json(feedbacks);
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};

// Feedback delete karaycha
exports.deleteFeedback = async (req, res) => {
    try {
        await Feedback.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Feedback Delete Zala!' });
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};