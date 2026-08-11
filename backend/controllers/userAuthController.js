const userAuthSchema = require('../models/userAuthModel')
const bcrypt = require('bcrypt')

exports.createUserAUth = async (req, res) => {

    const { email, password } = req.body

    try {

        if (!email || !password) {
            return res.status(400).json({
                msg: "Email and password are required"
            });
        }

        const isExist = await userAuthSchema.findOne({ email })
        if (isExist) {
            return res.status(401).json({ msg: 'This email is akready exists' })

        }

        const hash = await bcrypt.hash(password, 10)

        const cr = await userAuthSchema.create({ email, password: hash })
        res.status(200).json({ msg: 'Registered succesfully', data:cr })

    }

    catch (err) {
        res.status(400).json({
            msg: "Not Registered",
            error: err.message
        });
    }
}

exports.getUserAuth = async (req, res) => {

    const { limitBody, skipBody, sortBody, searchBody, sortByBody } = req.body

    try {

        const cr = await userAuthSchema.find(searchBody).sort(sortBody).limit(limitBody).skip(limitBody * skipBody)
        res.status(200).json({ msg: 'All Registered users are here ', data:cr })

    }

    catch (err) {

        res.status(400).json({ msg: 'Not All are here ', err: err.msg })

    }
}


exports.updateUserAuth = async (req, res) => {

    const { id } = req.params

    const { email, password } = req.body

    try {

        if (!email) {
            return res.status(401).json({ msg: ' email not found' })
        }

        const hash = await bcrypt.hash(password,10)

        const cr = await userAuthSchema.findByIdAndUpdate(id, { email, password: hash })
        res.status(200).json({ msg: 'updated succesfully', data: cr })


    }
    catch (err) {

        res.status(400).json({ msg: 'Not updated', err: err.msg })

    }
}

exports.deleteUserAuth = async (req, res) => {

    const { id } = req.params

    try {

        const de = await userAuthSchema.findByIdAndDelete(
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


