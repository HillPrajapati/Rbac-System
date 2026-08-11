const express = require("express");

const router = express.Router();

const standardController = require("../controllers/standardController");

router.post("/createStandard", standardController.createStandard);

router.post("/getStandard", standardController.getStandard);

router.post("/updateStandard/:id", standardController.updateStandard);

router.post("/deleteStandard/:id", standardController.deleteStandard);



module.exports = router;