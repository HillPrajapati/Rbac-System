

const userProfileModel = require('../models/userProfileModel')
const userAuthModel = require('../models/userAuthModel')
const userMemborshipModel = require('../models/userMemborshipModel')
const roleModel = require('../models/roleModel')
const bcrypt = require('bcrypt')
const { ObjectId } = require('mongodb');


function requireFunc({ username, education, password, email, isPasswordCheck = true }) {

    let msg = ''

    if (email.length == 0) {
        //   return  res.status(401).json({msg:'Username is required'})
        msg = 'email is required'
        return msg
    }


    if (isPasswordCheck && password.length == 0) {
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
        const u = memborship.map((d) => ({ ...d, userId: authCreate._id }))

        const memborShip = await userMemborshipModel.insertMany(u)

        res.status(200).json({ mg: 'Data Created', data: memborShip })
    } // 

    catch (err) {

        return res.status(500).json({ msg: err.message })

    }
}

//{email: ''}
exports.getUserProfile = async (req, res) => {

    let { searchBody, sortBody = { name: 1 }, skipBody, limitBody } = req.body || {}

    limitBody = parseInt(limitBody)
    try {


        const createdUser = await userAuthModel.aggregate([
            {
                '$match': searchBody
            },
            {
                '$limit': limitBody
            }, {
                '$skip': skipBody
            }, {
                '$project': {
                    'email': 1
                }
            }, {
                '$lookup': {
                    'from': 'users',
                    'localField': '_id',
                    'foreignField': 'userId',
                    'as': 'profileData'
                }
            }, {
                '$unwind': {
                    'path': '$profileData'
                }
            }, {
                '$project': {
                    'email': 1,
                    'profileData': {
                        'username': 1,
                        'education': 1
                    }
                }
            }, {
                '$lookup': {
                    'from': 'usermemborships',
                    'localField': '_id',
                    'foreignField': 'userId',
                    'as': 'MemborshipData'
                }
            }, {
                '$unwind': {
                    'path': '$MemborshipData'
                }
            }, {
                '$lookup': {
                    'from': 'roles',
                    'localField': 'MemborshipData.roleId',
                    'foreignField': '_id',
                    'as': 'roleData'
                }
            }, {
                '$unwind': {
                    'path': '$roleData'
                }
            }, {
                '$lookup': {
                    'from': 'departments',
                    'localField': 'MemborshipData.departmentId',
                    'foreignField': '_id',
                    'as': 'departmentData'
                }
            }, {
                '$unwind': {
                    'path': '$departmentData'
                }
            }, {
                '$project': {
                    'roleData': {
                        '_id': 0,
                        'createdAt': 0,
                        'updatedAt': 0,
                        'isActive': 0,
                        'isDeleted': 0,
                        '__v': 0
                    },
                    'departmentData': {
                        '_id': 0,
                        'createdAt': 0,
                        'updatedAt': 0,
                        'isActive': 0,
                        'isDeleted': 0,
                        '__v': 0
                    }
                }
            },
            {
                '$group': {
                    '_id': '$_id',
                    'email': { '$first': '$email' },
                    'profileData': { '$first': '$profileData' },
                    'memberships': {
                        '$push': {
                            '_id': '$MemborshipData._id',
                            'userId': '$MemborshipData.userId',
                            'roleId': '$MemborshipData.roleId',
                            'departmentId': '$MemborshipData.departmentId',
                            'isPrimary': '$MemborshipData.isPrimary',
                            'roleData': '$roleData',
                            'departmentData': '$departmentData'
                        }
                    }
                }
            }

        ])

        res.status(200).json({ mg: ' All Data here', data: createdUser })



    }

    catch (err) {

        return res.status(500).json({ msg: err })

    }
}


//searchBody:{_id:''}
exports.findByIdProfile = async (req, res) => {

    let { searchBody } = req.body || {}

    searchBody = {
        ...searchBody,
        _id: new ObjectId(searchBody._id)
    };


    try {


        const createdUser = await userAuthModel.aggregate([
            {
                '$match': searchBody
            },
            {
                '$project': {
                    'email': 1,

                }
            }, {
                '$lookup': {
                    'from': 'users',
                    'localField': '_id',
                    'foreignField': 'userId',
                    'as': 'profileData'
                }
            }, {
                '$unwind': {
                    'path': '$profileData'
                }
            }, {
                '$project': {
                    'email': 1,
                    'profileData': {
                        'username': 1,
                        'education': 1
                    }
                }
            }, {
                '$lookup': {
                    'from': 'usermemborships',
                    'localField': '_id',
                    'foreignField': 'userId',
                    'as': 'MemborshipData'
                }
            }, {
                '$unwind': {
                    'path': '$MemborshipData'
                }
            }, {
                '$lookup': {
                    'from': 'roles',
                    'localField': 'MemborshipData.roleId',
                    'foreignField': '_id',
                    'as': 'roleData'
                }
            }, {
                '$unwind': {
                    'path': '$roleData'
                }
            }, {
                '$lookup': {
                    'from': 'departments',
                    'localField': 'MemborshipData.departmentId',
                    'foreignField': '_id',
                    'as': 'departmentData'
                }
            }, {
                '$unwind': {
                    'path': '$departmentData'
                }
            }, {
                '$project': {
                    'roleData': {
                        '_id': 0,
                        'createdAt': 0,
                        'updatedAt': 0,
                        'isActive': 0,
                        'isDeleted': 0,
                        '__v': 0
                    },
                    'departmentData': {
                        '_id': 0,
                        'createdAt': 0,
                        'updatedAt': 0,
                        'isActive': 0,
                        'isDeleted': 0,
                        '__v': 0
                    }
                }
            },
            {
                '$group': {
                    '_id': '$_id',
                    'email': { '$first': '$email' },
                    'profileData': { '$first': '$profileData' },
                    'memberships': {
                        '$push': {
                            '_id': '$MemborshipData._id',
                            'userId': '$MemborshipData.userId',
                            'roleId': '$MemborshipData.roleId',
                            'departmentId': '$MemborshipData.departmentId',
                            'isPrimary': '$MemborshipData.isPrimary',
                            'roleData': '$roleData',
                            'departmentData': '$departmentData'
                        }
                    }
                }
            }

        ])

        let [data] = createdUser

        res.status(200).json({ msg: ' All Data here', data: data })


    }

    catch (err) {

        return res.status(500).json({ msg: err.message })

    }
}



exports.EditUserProfile = async (req, res) => {


    const { id, username, email, education, memborship } = req.body


    try {

        const isPasswordCheck = false

        //require mate check kryu
        const requireFuncResponse = requireFunc({ username, email, res, education, isPasswordCheck })

        if (requireFuncResponse.length !== 0) {
            return res.status(401).json({ msg: requireFuncResponse })
        }


        const isExistEmail = await userAuthModel.findOne({ $and: [{ _id: { $ne: id } }, { email: { $eq: email } }] })
        if (isExistEmail) {
            return res.status(400).json({ msg: 'Email is exists' })

        }
        const isExistProfile = await userProfileModel.findOne({ $and: [{ userId: { $ne: id } }, { username: { $eq: username } }] })
        if (isExistProfile) {
            return res.status(400).json({ msg: 'username is exists' })

        }
        const deleteMembor = await userMemborshipModel.deleteMany({ userId: new ObjectId(id) })

        const createData = await userAuthModel.findOneAndUpdate({_id:id}, { email, updatedAt: Date.now() })

        let createBody = { education: education, username: username, updatedAt: Date.now() }
        const createdUser = await userProfileModel.findOneAndUpdate({ userId: new ObjectId(id) }, createBody)

        const u = memborship.map((d) => ({ ...d, userId: createData._id }))

        const memborShip = await userMemborshipModel.insertMany(u)


        return res.status(200).json({ msg: 'Data updated' })
    }

    catch (err) {

        return res.status(500).json({ msg: err })

    }

}
