const express = require('express');
const router = express.Router();
const Person = require('../models/person');

//sending data to store in db received frm react/client using postman for that 
router.post('/' , async(req,res)=>{
    try{
        const data = req.body;      // data has object now not json

        //creating newPerson document using mongoose model
        const newPerson = new Person(data);
    
        //saving the data and getting response
        const response = await newPerson.save();
        console.log("data saved");
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: err.message});
    }
});

// suppose u had to get data from db (u can only read)
router.get('/', async(req,res)=>{
    try{
        const data = await Person.find();
        console.log("data fetched");
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: err.message});
    }
});

// parametrized apis
router.get('/:worktype' ,async (req,res)=>{
    try{
        const workType = req.params.worktype; //extract worktype from url
        if(workType=='manager' || workType=='chef'|| workType=='waiter'){
            const response = await Person.find({work : workType});
            console.log('response fetched');
            res.status(200).json(response);
        }
        else{
            res.status(404).json({error: 'invalid work type'});
        }
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: err.message});
    }
});

//update data
router.put('/:id',async(req,res)=>{
    try{
        const personId = req.params.id;    //extract id from url
        const updatePersonData = req.body;     // update the data of person

        const response = await Person.findByIdAndUpdate(personId,updatePersonData,{
            returnDocument : 'after',                 //return updated document
            runValidators : true       //run validations before giving updated
        })

        if(!response){
            return res.status(404).json({error:'peron not found'});
        }
        console.log('data updated');
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: err.message});
    }
})

//delete
router.delete('/:id', async(req,res)=>{
    try{
        const personId = req.params.id;
        const response = await Person.findByIdAndDelete(personId);
        if(!response){
            return res.status(404).json({error:'person not found'});
        }
        console.log('data deleted');
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: err.message});
    }
})
//comment add kiye
module.exports = router;