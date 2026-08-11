const Subject = require('../models/subjectModel')

exports.createSubject = async (req, res) => {

    const { name, isPrimary } = req.body

    try {

        if (!name) {
            res.status(401).json({ msg: 'PLease enter the name' })
        }

        const ifExists = await Subject.findOne({ name })
        if (ifExists) {
            res.status(401).json({ msg: 'Name is already exists' })
        }

        const cr = await Subject.create({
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


exports.getSubject = async (req, res) => {

    try {

        const subject = await Subject.find({isActive:true});

        res.status(200).json({
            msg: 'All names are here',
            data: subject
        });

    } catch (err) {

        res.status(500).json({
            msg: 'Not founded all names',
            msg: err.message
        });

    }

};


exports.updateSubject = async (req, res) => {

    try {

        const { id } = req.params

        const { name, isPrimary } = req.body;

        if (!name) {
            return res.status(401).json({ msg: 'PLease enter the name' })
        }

        const subject = await Subject.findByIdAndUpdate(
            id,
            {
                name
            },
            {
                new: true
            }
        );

        if (!subject) {
            return res.status(404).json({
                msg: "Subject not found"
            });
        }

        res.status(200).json({
            msg: "Subject updated successfully",
            data: subject
        });

    } catch (err) {

        res.status(500).json({
            msg: "Subject not updated ",
            msg: err.message
        });

    }
};


exports.deleteSubject = async (req, res) => {

    const { id } = req.params

    try {

        const subject = await Subject.findByIdAndDelete(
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

            msg: "Subject deleted successfully",
            data: subject
        });

    } catch (err) {

        res.status(500).json({
            msg: "Subject not deleted ",
            msg: err.message
        });

    }

};