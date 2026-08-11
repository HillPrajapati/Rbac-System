const express = require("express");

const router = express.Router();

const divisionController = require("../controllers/divisionController");

router.post("/createDivision", divisionController.createDivision);

router.post("/getDivision", divisionController.getDivision);

router.post("/updateDivision/:id", divisionController.updateDivision);

router.post("/deleteDivision/:id", divisionController.deleteDivision);



module.exports = router;