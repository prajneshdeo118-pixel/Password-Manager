const userModel = require("../models/usermodel");
const jwt = require("jsonwebtoken");

async function OtpVerification(req, res) {
    try {
        const { otp } = req.body;
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (new Date() > user.otpexpired) {
            return res.status(400).json({ message: "OTP has expired" });
        }

        if (otp !== user.otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        user.isVerified = true;
        user.otp = "";
        user.otpexpired = null;
        await user.save();

        return res.status(200).json({ message: "User successfully verified" });
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Unauthorized: Invalid token" });
        }
        console.error("OTP Verification Error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { OtpVerification };