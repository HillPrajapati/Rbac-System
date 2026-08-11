const Teacher = require('../models/teacherModel')

exports.createTeacher = async (req, res) => {

    const { name, isPrimary } = req.body

    try {

        if (!name) {
            res.status(401).json({ msg: 'PLease enter the name' })
        }

        const ifExists = await Teacher.findOne({ name })
        if (ifExists) {
            res.status(401).json({ msg: 'Name is already exists' })
        }

        const cr = await Teacher.create({
            name,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            createdBy: null,
            updatedBy: null,
           isPrimary: isPrimary ? isPrimary : false, 
            isActive: true,
            isDeleted: false
        })
        res.status(200).json({ msg: 'name is created', data: cr })


    }
    catch (err) {

        res.status(401).json({ msg: 'name doesnt created', msg: err.message })

    }
}


exports.getTeacher = async (req, res) => {

    try {

        const teacher = await Teacher.find({isActive:true});

        res.status(200).json({
            msg: 'All names are here',
            data: teacher
        });

    } catch (err) {

        res.status(500).json({
            msg: 'Not founded all names',
            msg: err.message
        });

    }

};


exports.updateTeacher = async (req, res) => {

    try {

        const { id } = req.params

        const { name, isPrimary } = req.body;

        if (!name) {
            return res.status(401).json({ msg: 'PLease enter the name' })
        }

        const teacher = await Teacher.findByIdAndUpdate(
            id,
            {
                name
            },
            {
                new: true
            }
        );

        if (!teacher) {
            return res.status(404).json({
                msg: "Teacher not found"
            });
        }

        res.status(200).json({
            msg: "Teacher updated successfully",
            data: teacher
        });

    } catch (err) {

        res.status(500).json({
            msg: "Teacher not updated ",
            msg: err.message
        });

    }
};


exports.deleteTeacher = async (req, res) => {

    const { id } = req.params

    try {

        const teacher = await Teacher.findByIdAndDelete(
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

            msg: "Teacher deleted successfully",
            data: teacher
        });

    } catch (err) {

        res.status(500).json({
            msg: "Teacher not deleted ",
            msg: err.message
        });

    }

};