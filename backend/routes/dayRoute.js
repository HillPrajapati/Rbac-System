const express = require("express");

const router = express.Router();

const dayController = require("../controllers/dayController");

router.post("/createDay", dayController.createDay);

router.post("/getDay", dayController.getDay);

router.post("/updateDay/:id", dayController.updateDay);

router.post("/deleteDay/:id", dayController.deleteDay);



module.exports = router;