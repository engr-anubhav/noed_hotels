const express = require('express');
const router = express.Router();

const Menu = require('../models/menu')

// if want to send menu data to db
router.post('/' , async(req,res)=>{
    try{
        const menudata = req.body;
        const newMenu = new Menu(menudata);
        const response = await newMenu.save();
        console.log("menu saved");
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: err.message});
    }
});

router.get('/', async(req,res)=>{
    try{
        const data= await Menu.find();
        console.log('menu fetched');
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: err.message});
    }
});

router.get('/:tasteType' , async(req,res)=>{
    try{
        const tasteBud = req.params.tasteType;
        if(tasteBud =='spicy' || tasteBud =='sour' || tasteBud =="sweet" || tasteBud=='bitter'){
            const response = await Menu.find({taste: tasteBud});
            console.log("response got");
            res.status(200).json(response);
        }
        else{
            res.status(404).json({error : 'invalid taste type'});
        }
    }
    catch(err){
        console.log(err);
        res.status(500).json({error : err.message});
    }
})

module.exports = router;