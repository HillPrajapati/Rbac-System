const mongoose = require('mongoose')

const registerSchema = new mongoose.Schema({

    userName: { type: String, required: true },

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        index: true
    },

    password: { type: String, required: true },

    createdAt: { type: Number, required: true, default: Date.now() },

    isActive: { type: Boolean, required: true, default: true },

    isDeleted: { type: Boolean, required: true, default: false }
})

module.exports = mongoose.model('Register', registerSchema)