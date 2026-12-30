require('dotenv').config();
const express = require ("express");
const app = new express();
const db = require("./db");

const PORT = process.env.PORT || 5000;

const bodyPraser = require('body-parser');  //convering json into object and store in req.body
app.use(bodyPraser.json());

// import the route files
const personRoutes = require('./routes/personRoutes');
app.use('/person', personRoutes);
const menuRoutes = require('./routes/menuRoutes');
app.use('/menu' , menuRoutes);

app.get('/',(req,res)=>{
    res.send("hello");
})

app.listen(PORT, ()=>{
    console.log(`Server is listening on port ${PORT}`);
})