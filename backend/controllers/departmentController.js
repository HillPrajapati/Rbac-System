const departmentSchema = require('../models/departmentModel')

exports.createDepartment = async (req, res) => {

    const { name } = req.body

    try {

        if (!name) {
            return res.status(400).json({
                msg: "name is required"
            });
        }

        const isExist = await departmentSchema.findOne({ name })
        if (isExist) {
            return res.status(401).json({ msg: 'This name is already exists' })

        }

        const cr = await departmentSchema.create({ name })
        return res.status(200).json({ msg: 'department Registered succesfully', data: cr })

    }

    catch (err) {
        return res.status(400).json({
            msg: "department Not Registered",
            error: err.message
        });
    }
}

exports.getDepartment = async (req, res) => {

    // const { limitBody, skipBody, sortBody, searchBody, sortByBody } = req.body
    // (searchBody).sort(sortBody).limit(limitBody).skip(limitBody * skipBody)

    let { limitBody, skipBody, searchBody } = req.body || {}
    searchBody = { ...searchBody, isDeleted: false }
    try {

        if (limitBody == null || skipBody == null) {


            const cr = await departmentSchema.find()
            return res.status(200).json({ msg: 'All department Registered users are here ', data: cr })

        }

      else{

          const count = await departmentSchema.countDocuments(searchBody)
        limitBody = parseInt(limitBody)

        const cr = await departmentSchema.find(searchBody).limit(limitBody).skip(limitBody * skipBody)
        return res.status(200).json({ msg: 'All department Registered users are here and count', data: cr, count: count })

      }
    }

    catch (err) {

        return res.status(400).json({ msg: err.message })

    }
}

exports.findByIdDepartment = async (req, res) => {

    const { id } = req.body

    try {

        const cr = await departmentSchema.findOne({ _id: id, isDeleted: false })
        return res.status(200).json({ msg: 'found succesfully', data: cr })

    }
    catch (err) {

        return res.status(400).json({ msg: 'Not found', err: err.msg })

    }
}

exports.updateDepartment = async (req, res) => {

    // const { id } = req.params

    const { name, id } = req.body


    try {

        if (!name) {
            return res.status(401).json({ msg: ' name not found' })
        }

        // const isExst = await departmentSchema

        const cr = await departmentSchema.findByIdAndUpdate(id, { name, updatedAt: Date.now() })
        return res.status(200).json({ msg: 'updated succesfully', data: cr })

    }
    catch (err) {

        return res.status(400).json({ msg: 'Not updated', err: err.msg })

    }
}

exports.deleteDepartment = async (req, res) => {

    const { id } = req.body

    try {

        const de = await departmentSchema.findByIdAndUpdate(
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


