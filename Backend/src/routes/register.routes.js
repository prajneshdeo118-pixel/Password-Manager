const express = require("express");
const { registerController } = require("../controllers/registercontroller");
const { logincontroller } = require("../controllers/logincontroller");
const { OtpVerification } = require("../controllers/otpverficationcontroller");
const router = express.Router();
router.post("/register", registerController);
router.post("/login", logincontroller);
router.post("/verification", OtpVerification);
module.exports = router;