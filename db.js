// mongoose to connect server to database
const mongoose = require("mongoose");

// const mongoURL = process.env.USER_URL_LOCAL;
const mongoURL= process.env.USER_URL;

mongoose.connect(mongoURL)        //connect to database
// mongoose maintains a default object connection represnting mongodb connection
const db = mongoose.connection;

//event listeners
db.on("connected", () => {
    console.log("MongoDB connected");
});

db.on("error", (err) => {
    console.log(err);
});

db.on("disconnected", () => {
    console.log("MongoDB disconnected");
});

//export database connection
module.exports = db;
