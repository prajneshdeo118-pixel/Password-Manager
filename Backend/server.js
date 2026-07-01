const express = require("express");
const app = require("./src/app");
const cors = require("cors");
const { connectDb } = require("./src/config/db");
require("dotenv").config();
connectDb();
app.listen(3000, () => {
    console.log("App is running on port 3000");
})