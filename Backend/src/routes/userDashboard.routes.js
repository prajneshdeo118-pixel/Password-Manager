const express = require("express");
const { newDetailscontroller } = require("../controllers/newDetailscontroller");
const { checkToken } = require("../middlewares/checkToken");
const { dashboardController } = require("../controllers/dashboardcontroller");
const router = express.Router();
router.get("/dashboard", checkToken, dashboardController);
router.post("/new", checkToken, newDetailscontroller);
module.exports = router;