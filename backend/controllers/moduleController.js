const moduleSchema = require('../models/moduleModel')

exports.createModule = async (req, res) => {

    const { name, permission } = req.body

    try {

        if (name.length == 0) {
            return res.json({ msg: 'name is required' })

        }
        if (permission.length == 0) {
            return res.json({ msg: 'name is required' })

        }

        const isExist = await moduleSchema.findOne({ name })

        if (isExist) {
            return res.json({ msg: 'This name is already exists' })

        }

        const createModule = await moduleSchema.create({ name, permission: permission })

        return res.json({ msg: 'created succesfully', data: createModule })

    }

    catch (err) {

            return res.json({ msg: 'not created', err: err.message })

    }
}


exports.getModule = async (req, res) => {


    try {

       
        const createModule = await moduleSchema.find()

        return res.json({ msg: 'found succesfully', data: createModule })

    }

    catch (err) {

            return res.json({ msg: 'not found', err: err.message })

    }
}


exports.editByIdModule = async (req, res) => {

    const {id } = req.body

    try {

        const createModule = await moduleSchema.findById({_id:id})

        return res.json({ msg: 'created succesfully', data: createModule })

    }

    catch (err) {

            return res.json({ msg: 'not created', err: err.message })

    }
}

exports.editModule = async (req, res) => {

    const {id, name, permission } = req.body

    try {

        if (name.length == 0) {
            return res.json({ msg: 'name is required' })

        }
        if (permission.length == 0) {
            return res.json({ msg: 'name is required' })

        }

        const isExist = await moduleSchema.findOne({$and: [{$ne:{_id:id}}, {$eq:{name: name}}]})

        if (isExist) {
            return res.json({ msg: 'This name is already exists on another id' })

        }

        const createModule = await moduleSchema.findOneAndUpdate({_id:id}, { name, permission: permission })

        return res.json({ msg: 'created succesfully', data: createModule })

    }

    catch (err) {

            return res.json({ msg: 'not created', err: err.message })

    }
}

