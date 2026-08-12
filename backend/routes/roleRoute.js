const express = require("express");

const router = express.Router();

const roleController = require("../controllers/roleController");

router.post("/createRole", roleController.createRole);

router.post("/getRole", roleController.getRole);

router.post("/findByIdRole", roleController.findByIdRole);

router.post("/updateRole", roleController.updateRole);

router.post("/deleteRole", roleController.deleteRole);



module.exports = router;