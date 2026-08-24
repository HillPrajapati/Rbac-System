

const userProfileModel = require('../models/userProfileModel')
const userAuthModel = require('../models/userAuthModel')
const userMemborshipModel = require('../models/userMemborshipModel')
const roleModel = require('../models/roleModel')
const departmentModel = require('../models/departmentModel')
const bcrypt = require('bcrypt')
const { ObjectId } = require('mongodb');
const jwt = require('jsonwebtoken')



// const{ username: 'hikl', password:'12345', email:'hill@mail.com', education:[{degree:'', institution:'', year:0, cgpa:0}] }
exports.register = async (req, res) => {

    try {

        const { username, password, email, education } = req.body
        // make requireFunc()
        //  email check kro agar khali na avo joie if bherelo ave if yes then got next line 86 else send err response
        if (email.length == 0) {
            return res.status(400).json({ msg: 'Email is Required' })
        }
        //  username check kro agar khali na avo joie if bherelo ave if yes then got next line 86 else send err response
        if (username.length == 0) {
            return res.status(400).json({ msg: 'username is Required' })
        }

        if (education.length == 0) {
            return res.status(400).json({ msg: 'education is Required' })
        }

        for (let i = 0; i < education.length; i++) {

            if (education[i].degree.length == 0) {
                return res.status(400).json({ msg: 'degree is Required' })
            }

            if (education[i].institution.length == 0) {
                return res.status(400).json({ msg: 'institution is Required' })
            }
        }



        //    make exist check func()
        // 1.  userauth ma email exist che knai e check krvanu pchi if yes then got next line 87 else send err response
        const isExistEmail = await userAuthModel.findOne({ email })
        if (isExistEmail) {
            return res.status(400).json({ msg: 'Email is already exist' })

        }

        // 1.  userprofile ma username exist che knai e check krvanu if yes then got next line 88 else send err response
        const isExistUsername = await userProfileModel.findOne({ username })
        if (isExistUsername) {
            return res.status(400).json({ msg: 'username is already exist' })
        }
        //    create krvanu 
        // 2.  pchi email  and password hash ma covert krin store krvanu userauth ma create krvanu email same na hoy to
        const hash = await bcrypt.hash(password, 10)
        const createAuth = await userAuthModel.create({ email, password: hash, createdAt: Date.now(), updatedAt: Date.now() })

        // 3.  pchi username and education create krvanu userprofile ma jema userID: id hse userauth ni
        const createProfile = await userProfileModel.create({ userId: createAuth._id, username, education, createdAt: Date.now(), updatedAt: Date.now() })

        // 4.  role entry create kro name:'superadmin' thi 
        const isExistRole = await roleModel.findOne({ name: 'Super_Admin' })
        let roleId = ''

        if (isExistRole) {
            roleId = isExistRole._id

        }
        else {
            const createRole = await roleModel.create({ name: 'Super_Admin' })
            roleId = createRole._id
        }

        // 4.  department entry create kro name:'IT' thi 
        const isExistDepart = await departmentModel.findOne({ name: 'Super_Admin_Department' })
        let departmentId = ''

        if (isExistDepart) {
            departmentId = isExistDepart._id

        }
        else {
            const createDepartment = await departmentModel.create({ name: 'Super_Admin_Department' })
            departmentId = createDepartment._id
        }

        // memborship ma nakho
        // 5.  memborship ma aa bnne role nd department data ni ids nakhvani che 
        const memborShipObj = { userId: createAuth._id, roleId: roleId, departmentId: departmentId }

        res.status(200).json({ msg: 'Created Succesfully' })

    }


    catch (err) {
        res.status(400).json({ msg: 'not created successfully', err: err.message })

    }
}


// payload = {email:'', password:''}
exports.login = async (req, res) => {

    const { email, password } = req.body

    try {

        // email , passwod bhrelo ave che ke nai e check krvanu
        if (email.length == 0 || password.length == 0) {
            return res.status(400).json({ msg: 'Email or password is Required' })
        }

        // isExist check
        // email exist che ke e check kro if che then eno password checl kro
        const emailExist = await userAuthModel.findOne({ email })

        if (!emailExist) {
            return res.status(400).json({ msg: 'Email does not exist' })

        }
        //  password chek krva mate brpyt.compare use krvanu 
        const comparePassword = await bcrypt.compare(password, emailExist.password)

        if (!comparePassword) {
            return res.status(400).json({ msg: 'Password is not valid' })

        }


        const userData = await userAuthModel.aggregate([
            {
                '$match': {
                    '_id': new ObjectId(emailExist._id)
                }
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
                        'username': 1
                    }
                }
            }, {
                '$lookup': {
                    'from': 'usermemborships',
                    'localField': '_id',
                    'foreignField': 'userId',
                    'as': 'memborShipData'
                }
            }, {
                '$lookup': {
                    'from': 'roles',
                    'localField': 'memborShipData.roleId',
                    'foreignField': '_id',
                    'as': 'roleResult'
                }
            }, {
                '$lookup': {
                    'from': 'departments',
                    'localField': 'memborShipData.departmentId',
                    'foreignField': '_id',
                    'as': 'departmentResult'
                }
            }, {
                '$project': {
                    'email': 1,
                    'profileData': {
                        'username': 1
                    },
                    'roleResult': {
                        'name': 1
                    },
                    'departmentResult': {
                        'name': 1
                    }
                }
            }
        ])

        // if juno password nd navo password check krya pchi same(valid) che to hve token create kro jwt thi
        const token = jwt.sign(
            {
                userId: emailExist._id,
                email: emailExist.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        )

        // aggreagate thi lookup kro jema thi username email and role and department mdse e data jwt.sign ma nakho


        res.status(200).json({ msg: 'Login succesfull', token, userData: userData })

    }
    catch (err) {
        res.status(400).json({ msg: 'not login successfully', err: err.message })

    }
}




