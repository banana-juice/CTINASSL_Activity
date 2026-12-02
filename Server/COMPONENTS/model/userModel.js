const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true

    },
    name:{
        type: String,
        required: true
    },
    // Used to sign in on the Staff Portal, e.g. 2024-1210123
    staffId: {
        type: String,
        unique: true,
        sparse: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('User', UserSchema);
