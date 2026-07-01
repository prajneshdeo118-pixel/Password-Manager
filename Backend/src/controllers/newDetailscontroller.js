const express = require("express");
const { passwordModel } = require("../models/Passwordsmodel");
const bcrypt = require("bcrypt");
const { encrypt } = require("../utils/encryption");
async function newDetailscontroller(req, res) {
    const { websitename, username, password } = req.body;
    const Password = encrypt(password)
    const newDetails = await passwordModel.create({
        websiteName: websitename,
        userName: username,
        password: Password,
        userId: req.user.userId
    })
    res.status(201).json({
        message: "NewDetails created successfully",
        newDetails
    })
}
module.exports = { newDetailscontroller };