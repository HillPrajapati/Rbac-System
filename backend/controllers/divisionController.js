const Division = require('../models/divisionModel')

exports.createDivision = async (req, res) => {

    const { name, isPrimary } = req.body

    try {

        if (!name) {
            res.status(401).json({ msg: 'PLease enter the name' })
        }

        const ifExists = await Division.findOne({ name })
        if (ifExists) {
            res.status(401).json({ msg: 'Name is already exists' })
        }

        const cr = await Division.create({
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


exports.getDivision = async (req, res) => {

    try {

        const division = await Division.find({isActive:true});

        res.status(200).json({
            msg: 'All names are here',
            data: division
        });

    } catch (err) {

        res.status(500).json({
            msg: 'Not founded all names',
            msg: err.message
        });

    }

};


exports.updateDivision = async (req, res) => {

    try {

        const { id } = req.params

        const { name, isPrimary } = req.body;

        if (!name) {
            return res.status(401).json({ msg: 'PLease enter the name' })
        }

        const division = await Division.findByIdAndUpdate(
            id,
            {
                name
            },
            {
                new: true
            }
        );

        if (!division) {
            return res.status(404).json({
                msg: "division not found"
            });
        }

        res.status(200).json({
            msg: "division updated successfully",
            data: division
        });

    } catch (err) {

        res.status(500).json({
            msg: "division not updated ",
            msg: err.message
        });

    }
};


exports.deleteDivision = async (req, res) => {

    const { id } = req.params

    try {

        const division = await Division.findByIdAndDelete(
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

            msg: "division deleted successfully",
            data: division
        });

    } catch (err) {

        res.status(500).json({
            msg: "division not deleted ",
            msg: err.message
        });

    }

};