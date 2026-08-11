const mongoose = require('mongoose')

const departmentSchema = new mongoose.Schema({

      name: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        index: true
    },

    createdAt: {type:Date, required:true, default: Date.now()},

    updatedAt:{type:Date, default: Date.now()},

    createdBy:{type:Date},

    updatedBy:{type:Date},

    isActive:{type:Boolean, required:true, default: true},

    isDeleted:{type:Boolean, required:true, default: false}
})

module.exports = mongoose.model('Department', departmentSchema)