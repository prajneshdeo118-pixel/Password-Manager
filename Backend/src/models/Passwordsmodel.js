const mongoose = require("mongoose");
const PasswordSchema = new mongoose.Schema({
    websiteName: {
        type: String,
        required: [true, "WebsiteName is Required"]
    },
    userName: {
        type: String,
        required: [true, "Username is Required"]
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
}, { timestamps: true });
const passwordModel = mongoose.model("password", PasswordSchema);
module.exports = { passwordModel };