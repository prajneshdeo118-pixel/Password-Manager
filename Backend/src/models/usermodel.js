const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required for registration"]
    },
    password: {
        type: String,
        required: [true, "Password is required for registration"]
    },
    email: {
        type: String,
        required: [true, "Email is required for verification"],
        unique: true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    otp: { type: String, default: "1223" },
    otpexpired: Date
}, {
    timestamps: true
});
const userModel = mongoose.model("user", userSchema);
module.exports = userModel;