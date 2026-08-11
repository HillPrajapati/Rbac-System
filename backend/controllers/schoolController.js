const School = require('../models/schoolModel')

exports.createSchool = async (req, res) => {

    const { name, isPrimary } = req.body

    try {

        if (!name) {
            res.status(401).json({ msg: 'PLease enter the name' })
        }

        const ifExists = await School.findOne({ name })
        if (ifExists) {
            res.status(401).json({ msg: 'Name is already exists' })
        }

        const cr = await School.create({
            name,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            createdBy: null,
            updatedBy: null,
            isPrimary: isPrimary ? isPrimary : false,

            // isActive: true,
            // isDeleted: false
        })
       return res.status(200).json({ msg: 'Name is created', data: cr })


    }
    catch (err) {

      return  res.status(401).json({ msg: 'Name doesnt created', msg: err.message })

    }
}

// const body = {limitBody: 4, skipBody:1, sortBody:{name:1}, searchBody:{name='keyur'} }  

exports.getSchools = async (req, res) => {

    let { limitBody, skipBody, sortBody, searchBody, sortByBody } = req.body

     limitBody = parseInt(limitBody)

      try {
                                                            //  1     1
        const a = await School.find(searchBody).sort(sortBody).limit(limitBody).skip(limitBody * skipBody)
        const count = await School.countDocuments(searchBody)

        // const schools = await School.find({
        //     isActive: true,
        //     limit: limit,
        //     skip: 1,
        //     sort: sorting,
        //      });

        return res.status(200).json({
            msg: 'All names are here',
            data: a,
            count: count
        });

    } catch (err) {

       return res.status(500).json({
            msg: 'Not founded all name',
            msg: err.message
        });

    }

};

exports.getSchoolByParticularId = async (req, res) => {

    let {  _id } = req.body


      try {
                                                            
        const a = await School.findOne({_id})

        return res.status(200).json({
            msg: 'All names are here',
            data: a,
        });

    } catch (err) {

       return res.status(500).json({
            msg: 'Not founded all name',
            msg: err.message
        });

    }

};



exports.updateSchool = async (req, res) => {

    try {

        const { id } = req.params

        const { name, isPrimary } = req.body;

        if (!name) {
            return res.status(401).json({ msg: 'PLease enter the name' })
        }

        const school = await School.findByIdAndUpdate(
            id,
            {
                name, isPrimary
            },
            {
                new: true
            }
        );

        if (!school) {
            return res.status(404).json({
                msg: "School not found"
            });
        }

       return res.status(200).json({
            msg: "School updated successfully",
            data: school
        });

    } catch (err) {

      return  res.status(500).json({
            msg: "School not updated ",
            msg: err.message
        });

    }
};


exports.deleteSchool = async (req, res) => {

    const { id } = req.params

    try {

        const school = await School.findByIdAndDelete(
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

            msg: "School deleted successfully",
            data: school
        });

    } catch (err) {

        res.status(500).json({
            msg: "School not deleted ",
            msg: err.message
        });

    }

};