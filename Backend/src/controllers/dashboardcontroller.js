const express = require("express")
const { passwordModel } = require("../models/Passwordsmodel");
const { decrypt } = require("../utils/encryption")
const userModel = require("../models/usermodel");
async function dashboardController(req, res) {
    const userId = req.user.userId;
    const passwords = await passwordModel.find({ userId });
    const details = passwords.map((item) => {
        return {
            websitename: item.websiteName,
            username: item.userName,
            password: decrypt(item.password)
        }
    });
    res.json(details);
}
module.exports = { dashboardController };