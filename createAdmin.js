const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

async function run() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/samruddhiDB');
        console.log('DB Connected');

        await User.deleteOne({ username: 'admin' });

        const hashed = await bcrypt.hash('admin123', 10);
        await new User({ username: 'admin', password: hashed, role: 'admin' }).save();

        console.log('Admin Tayyar! Username: admin, Password: admin123');
        process.exit();
    } catch (e) {
        console.log('Error:', e.message);
        process.exit();
    }
}
run();