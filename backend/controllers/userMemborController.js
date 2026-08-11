const userMemborshipSchema = require('../models/userMemborshipModel')
const userAuthSchema = require('../models/userAuthModel')
const userProfileSchema = require('../models/userProfileModel')
const roleSchema = require('../models/roleModel')
const bcrypt = require('bcrypt')

exports.createUserMembor = async (req, res) => {

    const { email, password, name, age, gender, roleId } = req.body

    try {

        const isExist = await userAuthSchema.findOne({ email })
        if (isExist) {
            return res.status(401).json({ msg: 'this email is already exists' })
        }

        const isNameExist = await userProfileSchema.findOne({ name })
        if (isNameExist) {
            return res.status(401).json({ msg: 'this name is already exists' })
        }

        const hash = await bcrypt.hash(password, 10)

        const u = await userAuthSchema.create({ email, password: hash })

        await userProfileSchema.create({userId: u._id, name, age, gender})


        const m = await userMemborshipSchema.create({userId:u._id, roleId: roleId})

        res.status(200).json({msg:'Membor created succesfully'})

    }
     catch (err) {
        res.status(400).json({
            msg: "Membor Not created",
            error: err.message
        });
    }
} 

exports.getUserMembor = async(req, res) => {

    const { limitBody, skipBody, sortBody, searchBody, sortByBody } = req.body

    try{

              const cr = await userMemborshipSchema.find(searchBody).populate('userId').populate('roleId').sort(sortBody).limit(limitBody).skip(limitBody * skipBody)
                res.status(200).json({ msg: 'All Membors  are here ', data:cr })
        
    }
     catch (err) {

        res.status(400).json({ msg: 'Not All are here ', err: err.msg })

    }

}

exports.updateMembor = async(req, res) => {

    const {id} = req.params

       const { email, password, name, age, gender, roleId } = req.body

       try{

        const nowDelete = await userMemborshipSchema.findByIdAndDelete(id)


           const isExist = await userAuthSchema.findOne({ email })
        if (isExist) {
            return res.status(401).json({ msg: 'this email is already exists' })
        }

        const isNameExist = await userProfileSchema.findOne({ name })
        if (isNameExist) {
            return res.status(401).json({ msg: 'this name is already exists' })
        }

        const hash = await bcrypt.hash(password, 10)

        const u = await userAuthSchema.create({ email, password: hash })

        await userProfileSchema.create({userId: u._id, name, age, gender})


        const m = await userMemborshipSchema.create({userId:u._id, roleId: roleId})

       return  res.status(200).json({msg:'Membor created succesfully'})


       }
       catch{

       }

}