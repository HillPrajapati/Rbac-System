const Branch = require('../models/branchModel')

exports.createBranch = async (req, res) => {

    const { name, isPrimary } = req.body

    try {

        if (!name) {
            res.status(401).json({ msg: 'PLease enter the name' })
        }

        const ifExists = await Branch.findOne({ name })
        if (ifExists) {
            res.status(401).json({ msg: 'Name is already exists' })
        }

        const cr = await Branch.create({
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

exports.getBranchByParticularBranch = async (req, res) => {

    let {  _id  } = req.body

    try {

        const branch = await Branch.findOne({_id}).lean()

        res.status(200).json({
            msg: 'All names are here',
            data: branch,
    
        });

    } catch (err) {

        res.status(500).json({
            msg: 'Not founded all names',
            msg: err.message
        });

    }

};


exports.getBranch = async (req, res) => {

    let { limitBody, skipBody, sortBody, searchBody, sortByBody } = req.body

     limitBody = parseInt(limitBody)
     const count = await Branch.countDocuments()

    try {

        const branch = await Branch.find(searchBody).sort(sortBody).limit(limitBody).skip(limitBody * skipBody)

        res.status(200).json({
            msg: 'All names are here',
            data: branch,
            count: count
        });

    } catch (err) {

        res.status(500).json({
            msg: 'Not founded all names',
            msg: err.message
        });

    }

};


exports.updateBranch = async (req, res) => {

    try {

        const { id } = req.params

        const { name, isPrimary } = req.body;

        if (!name) {
            return res.status(401).json({ msg: 'PLease enter the name' })
        }

        const branch = await Branch.findByIdAndUpdate(
            id,
            {
                name,
                isPrimary
            },
            {
                new: true
            }
        );

        if (!branch) {
            return res.status(404).json({
                msg: "branch not found"
            });
        }

        res.status(200).json({
            msg: "branch updated successfully",
            data: branch
        });

    } catch (err) {

        res.status(500).json({
            msg: "branch not updated ",
            msg: err.message
        });

    }
};


exports.deleteBranch = async (req, res) => {

    const { id } = req.params

    try {

        const branch = await Branch.findByIdAndDelete(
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

            msg: "branch deleted successfully",
            data: branch
        });

    } catch (err) {

        res.status(500).json({
            msg: "Branch not deleted ",
            msg: err.message
        });

    }

};