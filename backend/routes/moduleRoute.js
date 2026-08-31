const express = require("express");

const router = express.Router();

const moduleController = require("../controllers/moduleController");

router.post("/createModule", moduleController.createModule);

router.post("/getModule", moduleController.getModule);

router.post("/editById", moduleController.editByIdModule);

router.post("/editModule", moduleController.editModule);





module.exports = router;