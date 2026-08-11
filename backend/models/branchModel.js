const mongoose = require('mongoose')

const branchSchema = new mongoose.Schema({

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

    isPrimary:{type:Boolean, required:true},

    isActive:{type:Boolean, required:true},

    isDeleted:{type:Boolean, required:true}
})

module.exports = mongoose.model('Branch', branchSchema)