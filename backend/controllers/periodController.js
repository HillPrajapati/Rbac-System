const Period = require('../models/periodModel')

exports.createPeriod = async (req, res) => {

    const { name, isPrimary } = req.body

    try {

        if (!name) {
            res.status(401).json({ msg: 'PLease enter the name' })
        }

        const ifExists = await Period.findOne({ name })
        if (ifExists) {
            res.status(401).json({ msg: 'Name is already exists' })
        }

        const cr = await Period.create({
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


exports.getPeriod = async (req, res) => {

    try {

        const period = await Period.find({isActive:true});

        res.status(200).json({
            msg: 'All names are here',
            data: period
        });

    } catch (err) {

        res.status(500).json({
            msg: 'Not founded all names',
            msg: err.message
        });

    }

};


exports.updatePeriod = async (req, res) => {

    try {

        const { id } = req.params

        const { name, isPrimary } = req.body;

        if (!name) {
            return res.status(401).json({ msg: 'PLease enter the name' })
        }

        const period = await Period.findByIdAndUpdate(
            id,
            {
                name
            },
            {
                new: true
            }
        );

        if (!period) {
            return res.status(404).json({
                msg: "Period not found"
            });
        }

        res.status(200).json({
            msg: "Period updated successfully",
            data: period
        });

    } catch (err) {

        res.status(500).json({
            msg: "Period not updated ",
            msg: err.message
        });

    }
};


exports.deletePeriod = async (req, res) => {

    const { id } = req.params

    try {

        const period = await Period.findByIdAndDelete(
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

            msg: "Period deleted successfully",
            data: period
        });

    } catch (err) {

        res.status(500).json({
            msg: "Period not deleted ",
            msg: err.message
        });

    }

};