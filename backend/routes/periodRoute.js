const express = require("express");

const router = express.Router();

const periodController = require("../controllers/periodController");

router.post("/createPeriod", periodController.createPeriod);

router.post("/getPeriod", periodController.getPeriod);

router.post("/updatePeriod/:id", periodController.updatePeriod);

router.post("/deletePeriod/:id", periodController.deletePeriod);



module.exports = router;