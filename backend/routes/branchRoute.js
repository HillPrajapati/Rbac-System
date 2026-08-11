const express = require("express");

const router = express.Router();

const branchController = require("../controllers/branchController");

router.post("/createBranch", branchController.createBranch);

router.post("/getBranch", branchController.getBranch);

router.post("/getParticularBranch", branchController.getBranchByParticularBranch);

router.post("/updateBranch/:id", branchController.updateBranch);

router.post("/deleteBranch/:id", branchController.deleteBranch);



module.exports = router;