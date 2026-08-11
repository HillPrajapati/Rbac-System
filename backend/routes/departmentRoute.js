const express = require("express");

const router = express.Router();

const departmentController = require("../controllers/departmentController");

router.post("/createDepartment", departmentController.createDepartment);

router.post("/getDepartment", departmentController.getDepartment);

router.post("/findByIdDepartment", departmentController.findByIdDepartment);

router.post("/updateDepartment", departmentController.updateDepartment);

router.post("/deleteDepartment", departmentController.deleteDepartment);



module.exports = router;