const express = require("express");

const router = express.Router();

const userAuthController = require("../controllers/userAuthController");

router.post("/createUserAuth", userAuthController.createUserAUth);

router.post("/getUserAuth", userAuthController.getUserAuth);

router.post("/updateUserAuth/:id", userAuthController.updateUserAuth);

router.post("/deleteUserAuth/:id", userAuthController.deleteUserAuth);



module.exports = router;