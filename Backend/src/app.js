const express = require("express");
const cors = require("cors");
const app = express();
const cookeieparser = require("cookie-parser");
const RegisterUser = require("./routes/register.routes");
const UserDashboard = require("../src/routes/userDashboard.routes");
const jwt = require("jsonwebtoken");
app.use(express.json());
app.use(cookeieparser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use("/auth", RegisterUser);
app.use("/user", UserDashboard);
app.get("/verify", (req, res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            isLoggedIn: false
        });
    }
    else {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            res.json({
                isLoggedIn: true
            })

        } catch (error) {
            return res.status(401).json({
                isLoggedIn: false
            });
        }
    }
})
app.get("/logout", (req, res) => {
    res.clearCookie("token");
    return res.status(201).json({
        success: true,
        message: "Logout Sucessfull"
    })
})
module.exports = app;