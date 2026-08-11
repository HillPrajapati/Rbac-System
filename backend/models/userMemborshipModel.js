const mongoose = require('mongoose')

const userMemborshipSchema = new mongoose.Schema({

    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'UserAuth' },
    roleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' },
    departmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
    isPrimary: { type: Boolean, default: false }

})

module.exports = mongoose.model('userMemborship', userMemborshipSchema)