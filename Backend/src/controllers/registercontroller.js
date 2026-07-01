const express = require("express");
const userModel = require("../models/usermodel");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendEmail } = require("../services/email.service")
async function registerController(req, res) {
    const { username, email, password } = req.body;
    const isExists = await userModel.findOne({ email });
    if (isExists) {
        return res.status(422).json({
            message: "User already registered",
            status: failed
        })
    }
    function generateOtp() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
        username,
        email,
        password: hashPassword
    });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" });
    res.cookie("token", token, {
        httpOnly: true,
    });
    res.status(201).json({
        message: "User registered successfully",
        user: {
            userId: user._id,
            username: user.username,
            userEmail: user.email
        },
        token
    });
    const OTP = generateOtp();
    const Otpexpired = new Date(Date.now() + 5 * 60 * 1000);
    user.otp = OTP;
    user.otpexpired = Otpexpired;
    await user.save();
    sendEmail(user.email, "OTP Verification", OTP);
}
module.exports = { registerController };