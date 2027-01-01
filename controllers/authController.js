const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// SIGNUP
exports.signup = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ msg: 'Enter both username and password!' });

        const exist = await User.findOne({ username });
        if (exist) return res.status(400).json({ msg: 'This username is already taken!' });

        const hashed = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hashed });
        await user.save();
        res.json({ msg: 'Sign-up successful! Now log in..' });
    } catch (e) { res.status(500).json({ msg: e.message }); }
};

// LOGIN
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ msg: 'User not found! Please sign up first.' });

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.status(400).json({ msg: 'Incorrect password!' });

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
        res.json({ msg: 'Login Successful! 💄', token, username: user.username, role: user.role });
    } catch (e) { res.status(500).json({ msg: e.message }); }
};

// LOGOUT - HI NAVIN ADD KELI
exports.logout = async (req, res) => {
    try {
        // JWT ha frontend madhe store hoto, tyamule backend la fakt success sangaycha
        // Frontend token delete karnar
        res.json({ msg: 'Logout Successful!' });
    } catch (e) { res.status(500).json({ msg: e.message }); }
};