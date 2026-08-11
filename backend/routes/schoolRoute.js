const express = require("express");

const router = express.Router();

const schoolController = require("../controllers/schoolController");

router.post("/createSchool", schoolController.createSchool);

router.post("/getSchool", schoolController.getSchools);

router.post("/getParticularSchool", schoolController.getSchoolByParticularId);

router.post("/updateSchool/:id", schoolController.updateSchool);

router.post("/deleteSchool/:id", schoolController.deleteSchool);



module.exports = router;