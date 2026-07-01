const mongoose = require("mongoose");
function connectDb() {
    mongoose.connect(process.env.MONGODB_URI).then(() => {
        console.log("Connected to Database");
    }).catch((err) => {
        console.log("error in connection the database");
        console.log(err);
    })
}
module.exports = {
    connectDb
}