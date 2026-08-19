const express = require("express");

const router = express.Router();

const userProfileController = require("../controllers/userProfileController");

router.post("/createUserProfile", userProfileController.createUserProfile);

router.post("/getUserProfile", userProfileController.getUserProfile);

router.post("/findByIdProfile", userProfileController.findByIdProfile);

router.post("/updateUserProfile", userProfileController.EditUserProfile);

// router.post("/deleteUserProfile/:id", userProfileController.deleteUserProfile);



module.exports = router;