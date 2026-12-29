const mongoose = require('mongoose')

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true 
    },
    age:{
        type: Number
    },
    work:{
        type: String,
        enum: ['chef', 'waiter', 'manager'],
        required: true
    },
    mobile:{
        type: String
    },
    email:{
        type: String,
        required: true
    }
})

// Person is model name 
// MyPerson is variable that stores returned value 
const MyPerson = mongoose.model('Person' , personSchema);
module.exports= MyPerson;