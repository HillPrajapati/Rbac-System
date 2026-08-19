const roleSchema = require('../models/roleModel')

exports.createRole = async (req, res) => {

    const { name } = req.body

    try {

        if (!name) {
            return res.status(400).json({
                msg: "name is required"
            });
        }

        const isExist = await roleSchema.findOne({ name })
        if (isExist) {
            return res.status(401).json({ msg: 'This name is already exists' })

        }

        const cr = await roleSchema.create({ name })
        res.status(200).json({ msg: 'role Registered succesfully', data: cr })

    }

    catch (err) {
        res.status(400).json({
            msg: "role Not Registered",
            error: err.message
        });
    }
}

exports.getRole = async (req, res) => {

    // const { limitBody, skipBody, sortBody, searchBody, sortByBody } = req.body
    // (searchBody).sort(sortBody).limit(limitBody).skip(limitBody * skipBody)

    const { limitBody, skipBody } = req.body || {}

    try {

        if (limitBody == null || skipBody== null) {
            const f = await roleSchema.find()
            res.status(200).json({
                msg: 'All roles Registered users are here ',
                data: f,
            })
        }

        else {

            const cr = await roleSchema.find().limit(limitBody).skip(limitBody * skipBody)
            const count = await roleSchema.countDocuments()
            res.status(200).json({
                msg: 'All roles Registered users and filters are here ',
                data: cr,
                count: count
            })
        }

    }

    catch (err) {

        res.status(400).json({ msg: 'Not All are here ', err: err.msg })

    }
}

exports.findByIdRole = async (req, res) => {

    const { id } = req.body

    try {

        const cr = await roleSchema.findOne({ _id: id, isDeleted: false })
        return res.status(200).json({ msg: 'found succesfully', data: cr })

    }
    catch (err) {

        return res.status(400).json({ msg: 'Not found', err: err.msg })

    }
}


exports.updateRole = async (req, res) => {


    const { name, id } = req.body


    try {

        if (!name) {
            return res.status(401).json({ msg: ' name not found' })
        }

        const cr = await roleSchema.findByIdAndUpdate(id, { name, updatedAt: Date.now() })
        res.status(200).json({ msg: 'updated succesfully', data: cr })

    }
    catch (err) {

        res.status(400).json({ msg: 'Not updated', err: err.msg })

    }
}

exports.deleteRole = async (req, res) => {

    const { id } = req.body

    try {

        const de = await roleSchema.findByIdAndUpdate(
            id,
            {
                isDeleted: true,
                updatedAt: Date.now()
            },
            {
                new: true
            }

        );

        res.status(200).json({

            msg: " deleted successfully",
            data: de
        });

    }
    catch (err) {

        res.status(400).json({ msg: 'Not deleted', err: err.msg })

    }
}


