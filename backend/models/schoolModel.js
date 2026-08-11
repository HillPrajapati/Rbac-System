const mongoose = require('mongoose')

const schoolSchema = new mongoose.Schema({

      name: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        index: true
    },

    createdAt: {type:Number, required:true},

    updatedAt:{type:Number, required:true},

    createdBy:{type:String},

    updatedBy:{type:String},

    isActive:{type:Boolean, required:true, default: true},

    isDeleted:{type:Boolean, required:true, default: false},

    isPrimary:{type:Boolean, required:true},
    
})

module.exports = mongoose.model('School', schoolSchema)