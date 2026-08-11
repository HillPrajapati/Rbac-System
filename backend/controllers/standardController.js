const Standard = require('../models/standardModel')

exports.createStandard = async (req, res) => {

    const { name, isPrimary } = req.body

    try {

        if (!name) {
            res.status(401).json({ msg: 'PLease enter the name' })
        }

        const ifExists = await Standard.findOne({ name })
        if (ifExists) {
            res.status(401).json({ msg: 'this name is already exists' })
        }

        const cr = await Standard.create({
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


exports.getStandard = async (req, res) => {

    try {

        const standard = await Standard.find({isActive:true});

        res.status(200).json({
            msg: 'All names are here',
            data: standard
        });

    } catch (err) {

        res.status(500).json({
            msg: 'Not founded all names',
            msg: err.message
        });

    }

};


exports.updateStandard = async (req, res) => {

    try {

        const { id } = req.params

        const { name, isPrimary } = req.body;

        if (!name) {
            return res.status(401).json({ msg: 'PLease enter the name' })
        }

        const standard = await Standard.findByIdAndUpdate(
            id,
            {
                name
            },
            {
                new: true
            }
        );

        if (!standard) {
            return res.status(404).json({
                msg: "standard not found"
            });
        }

        res.status(200).json({
            msg: "standard updated successfully",
            data: standard
        });

    } catch (err) {

        res.status(500).json({
            msg: "standard not updated ",
            msg: err.message
        });

    }
};


exports.deleteStandard = async (req, res) => {

    const { id } = req.params

    try {

        const standard = await Standard.findByIdAndDelete(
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

            msg: "standard deleted successfully",
            data: standard
        });

    } catch (err) {

        res.status(500).json({
            msg: "standard not deleted ",
            msg: err.message
        });

    }

};