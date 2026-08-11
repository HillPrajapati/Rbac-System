// const userProfileSchema = require('../models/userProfileModel')
// const bcrypt = require('bcrypt')

// exports.createUserProfile = async (req, res) => {

//     const { name, gender, age } = req.body

//     try {

//         if (!name || !gender || !age) {
//             return res.status(400).json({
//                 msg: "Email,  password and age are required"
//             });
//         }

//         const isExist = await userProfileSchema.findOne({ name })
//         if (isExist) {
//             return res.status(401).json({ msg: 'This name is akready exists' })

//         }

//         const cr = await userProfileSchema.create({ name, gender, age  })
//         res.status(200).json({ msg: 'profil Registered succesfully', data:cr })

//     }

//     catch (err) {
//         res.status(400).json({
//             msg: "Profile Not Registered",
//             error: err.message
//         });
//     }
// }

// exports.getUserProfile = async (req, res) => {

//     const { limitBody, skipBody, sortBody, searchBody, sortByBody } = req.body

//     try {

//         const cr = await userProfileSchema.find(searchBody).sort(sortBody).limit(limitBody).skip(limitBody * skipBody)
//         res.status(200).json({ msg: 'All Profile Registered users are here ', data:cr })

//     }

//     catch (err) {

//         res.status(400).json({ msg: 'Not All are here ', err: err.msg })

//     }
// }


// exports.updateUserProfile = async (req, res) => {

//     const { id } = req.params

//        const { name, gender, age } = req.body


//     try {

//         if (!name) {
//             return res.status(401).json({ msg: ' name not found' })
//         }


//         const cr = await userProfileSchema.findByIdAndUpdate(id, { name, gender, age , updatedAt: Date.now()})
//         res.status(200).json({ msg: 'updated succesfully', data: cr })


//     }
//     catch (err) {

//         res.status(400).json({ msg: 'Not updated', err: err.msg })

//     }
// }

// exports.deleteUserProfile = async (req, res) => {

//     const { id } = req.params

//     try {

//         const de = await userProfileSchema.findByIdAndDelete(
//             id,
//             {
//                 isDeleted: true,
//                 isActive: false
//             },
//             {
//                 new: true
//             }
//         );

//         res.status(200).json({

//             msg: " deleted successfully",
//             data: de
//         });

//     }
//     catch (err) {

//         res.status(400).json({ msg: 'Not deleted', err: err.msg })

//     }
// }


const userProfileModel = require('../models/userProfileModel')
const userAuthModel = require('../models/userAuthModel')
const userMemborshipModel = require('../models/userMemborshipModel')
const roleModel = require('../models/roleModel')
const bcrypt = require('bcrypt')

function requireFunc({ username, education, password, email }) {

    let msg = ''

    if (email.length == 0) {
        //   return  res.status(401).json({msg:'Username is required'})
        msg = 'email is required'
        return msg
    }


    if (password.length == 0) {
        msg = 'Password is required'
        return msg
    }

    if (username.length == 0) {
        //   return  res.status(401).json({msg:'Username is required'})
        msg = 'Username is required'
        return msg
    }

    for (let i = 0; i < education.length; i++) {

        if (education[i].degree.length == 0) {
            // res.status(401).json({msg:'degree is required'})
            msg = 'degree is required'
            return msg

        }

        if (education[i].institution.length == 0) {
            // res.status(401).json({msg:'institution is required'})
            msg = 'institution is required'
            return msg

        }
    }

    return msg
}

async function existsFunc({ username, email }) {

    let msg = ''


    const isExistEmail = await userAuthModel.findOne({ email })

    if (isExistEmail) {

        msg = ` email : ${email} already exists`

        return msg
    }

    const isExist = await userProfileModel.findOne({ username })

    if (isExist) {

        msg = ` username : ${username} already exists`

        return msg
    }

    return msg
}

// async function existsEditFunc(userProfileModel, res, id) {

//     const existId = await userProfileModel.findOne($ne:{_id: id})
// }

// {username: 'k', education:[{degree:'', institution:'', year:0, cgpa:0 }], email:'', password:'', roleNames  
//[{ roleId:1, departmentId:1, isPrimary:false}]
exports.createUserProfile = async (req, res) => {

    try {

        const { username, education, email, password, memborship } = req.body
        //need to check bdhi keys with data type

        //require mate check kryu
        const requireFuncResponse = requireFunc({ username, email, password, res, education })

        if (requireFuncResponse.length !== 0) {
            return res.status(401).json({ msg: requireFuncResponse })
        }


        //exist no code
        const exsistFuncResponse = await existsFunc({ username, email })

        if (exsistFuncResponse.length !== 0) {
            return res.status(401).json({ msg: exsistFuncResponse })
        }

        //create krvano
        const hash = await bcrypt.hash(password, 10)

        const authCreate = await userAuthModel.create({ email, password: hash })

        let createBody = { ...req.body, userId: authCreate._id, createdAt: Date.now(), updatedAt: Date.now() }
        const createdUser = await userProfileModel.create(createBody)

        // let u = []
        // for (let i = 0; i < memborship.length; i++) {

        //     const memborCreateObject = { userId: authCreate._id, roleId: memborShip[i].roleId, departmentId: memborship[i].departmentId, isPrimary: memborShip[i].isPrimary}
        //     u.push(memborCreateObject)

        // }
        const u = memborship.map((d) => ( {...d, userId: authCreate._id}))

        const memborShip = await userMemborshipModel.insertMany(u)

        res.status(200).json({ mg: 'Data Created', data: memborShip })
    } // 

    catch (err) {

        return res.status(500).json({ msg: err.message })

    }
}

exports.getUserProfile = async (req, res) => {

    const { searchBody, sortBody = { name: 1 }, skipBody, limitBody } = req.body


    try {

        const createdUser = await userProfileModel.find().sort(sortBody)

        res.status(200).json({ mg: 'Data Created', data: createdUser })
    }

    catch (err) {

        return res.status(500).json({ msg: err })

    }
}

exports.EditUserProfile = async (req, res) => {

    const { id } = req.params

    const { username, education } = req.body


    try {

        //require mate check kryu
        const requireFuncResponse = requireFunc({ username, res, education })

        if (requireFuncResponse.length !== 0) {
            return res.status(401).json({ msg: requireFuncResponse })
        }

        //exist no code
        const exsistEditFuncResponse = await existsEditFunc({ userProfileModel, res, id })

        if (exsistFuncResponse.length !== 0) {
            return res.status(401).json({ msg: exsistFuncResponse })
        }

        const deleteMembor = await userMemborshipModel.findByIdAndDelete(id)
        const deleteAuth = await userProfileModel.findByIdAndDelete(id)
        const createData = await userMemborshipModel.create()

        // let createBody = { ...req.body, createdAt: Date.now(), updatedAt: Date.now() }
        // const createdUser = await userProfileModel.findByIdAndUpdate(id, {createBody})

        res.sstatus(200).json({ mg: 'Data Created', data: createdUser })
    }

    catch (err) {

        return res.status(500).json({ msg: err })

    }

}
