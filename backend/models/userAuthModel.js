const mongoose = require('mongoose')

const userAuthSchema = new mongoose.Schema({

      email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        index: true
    },

    password: {type:String, required: true},

    createdAt: {type:Number, required:true, default:Date.now()},

    updatedAt:{type:Number, required:true, default:Date.now()},

    createdBy:{type:Date},

    updatedBy:{type:Date},

    isActive:{type:Boolean, required:true, default: true},

    isDeleted:{type:Boolean, required:true, default: false}
})

module.exports = mongoose.model('UserAuth', userAuthSchema)