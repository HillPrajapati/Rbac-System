const Day = require('../models/DayModel')

exports.createDay = async (req, res) => {

    const { name, isPrimary } = req.body

    try {

        if (!name) {
            res.status(401).json({ msg: 'PLease enter the name' })
        }

        const ifExists = await Day.findOne({ name })
        if (ifExists) {
            res.status(401).json({ msg: 'Name is already exists' })
        }

        const cr = await Day.create({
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


exports.getDay = async (req, res) => {

    try {

        const day = await Day.find({isActive:true});

        res.status(200).json({
            msg: 'All names are here',
            data: day
        });

    } catch (err) {

        res.status(500).json({
            msg: 'Not founded all names',
            msg: err.message
        });

    }

};


exports.updateDay = async (req, res) => {

    try {

        const { id } = req.params

        const { name, isPrimary } = req.body;

        if (!name) {
            return res.status(401).json({ msg: 'PLease enter the name' })
        }

        const day = await Day.findByIdAndUpdate(
            id,
            {
                name
            },
            {
                new: true
            }
        );

        if (!day) {
            return res.status(404).json({
                msg: "Day not found"
            });
        }

        res.status(200).json({
            msg: "Day updated successfully",
            data: day
        });

    } catch (err) {

        res.status(500).json({
            msg: "Day not updated ",
            msg: err.message
        });

    }
};


exports.deleteDay = async (req, res) => {

    const { id } = req.params

    try {

        const day = await Day.findByIdAndDelete(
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

            msg: "Day deleted successfully",
            data: day
        });

    } catch (err) {

        res.status(500).json({
            msg: "Day not deleted ",
            msg: err.message
        });

    }

};