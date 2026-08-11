const express = require("express");

const router = express.Router();

const subjectController = require("../controllers/subjectController");

router.post("/createSubject", subjectController.createSubject);

router.post("/getSubject", subjectController.getSubject);

router.post("/updateSubject/:id", subjectController.updateSubject);

router.post("/deleteSubject/:id", subjectController.deleteSubject);



module.exports = router;