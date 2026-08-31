const mongoose = require('mongoose')

const moduleSchema = new mongoose.Schema({

      name: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        index: true
    },

    permission:{type:Array, required:true},

})

module.exports = mongoose.model('Module', moduleSchema)