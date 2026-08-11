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

        const cr = await roleSchema.create({ name  })
        res.status(200).json({ msg: 'role Registered succesfully', data:cr })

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
    try {

        const cr = await roleSchema.find()
        res.status(200).json({ msg: 'All roles Registered users are here ', data:cr })

    }

    catch (err) {

        res.status(400).json({ msg: 'Not All are here ', err: err.msg })

    }
}


exports.updateRole = async (req, res) => {

    const { id } = req.params

       const { name } = req.body


    try {

        if (!name) {
            return res.status(401).json({ msg: ' name not found' })
        }

        const cr = await roleSchema.findByIdAndUpdate(id, { name, updatedAt: Date.now()})
        res.status(200).json({ msg: 'updated succesfully', data: cr })

    }
    catch (err) {

        res.status(400).json({ msg: 'Not updated', err: err.msg })

    }
}

exports.deleteRole = async (req, res) => {

    const { id } = req.params

    try {

        const de = await roleSchema.findByIdAndDelete(
            id,
            {
                isDeleted: true,
                isActive: false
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


