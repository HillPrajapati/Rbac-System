const express = require("express");

const router = express.Router();

const teacherController = require("../controllers/teacherController");

router.post("/createTeacher", teacherController.createTeacher);

router.post("/getTeacher", teacherController.getTeacher);

router.post("/updateTeacher/:id", teacherController.updateTeacher);

router.post("/deleteTeacher/:id", teacherController.deleteTeacher);



module.exports = router;