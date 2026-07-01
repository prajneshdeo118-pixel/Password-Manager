const express = require("express");
const userModel = require("../models/usermodel");
const bcrypt = require("bcrypt");
const { sendEmail } = require("../services/email.service");
const jwt = require("jsonwebtoken");
async function logincontroller(req, res) {
    function generateOtp() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    console.log(user.email);
    if (!user) {
        return res.status(401).json({
            message: "User not found"
        })
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }
    const OTP = generateOtp();
    const Otpexpired = new Date(Date.now() + 5 * 60 * 1000);
    user.otp = OTP;
    user.otpexpired = Otpexpired;
    user.isVerified = false;
    await user.save();
    sendEmail(user.email, "OTP Verification", OTP);
    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "3d" }
    );
    res.cookie("token", token, {
        httpOnly: true
    }).status(200).json({
        message: "Login successful proceed to verification"
    });
}
module.exports = { logincontroller };