const jwt = require("jsonwebtoken");
async function checkToken(req, res, next) {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({
                message: "Please login First"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = decoded;
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid Token"
        })
    }
}
module.exports = { checkToken };