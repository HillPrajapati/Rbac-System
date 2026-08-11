const express = require("express");

const router = express.Router();

const userProfileController = require("../controllers/userProfileController");

router.post("/createUserProfile", userProfileController.createUserProfile);

router.post("/getUserProfile", userProfileController.getUserProfile);

// router.post("/updateUserProfile/:id", userProfileController.updateUserProfile);

// router.post("/deleteUserProfile/:id", userProfileController.deleteUserProfile);



module.exports = router;