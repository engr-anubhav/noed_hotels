const mongoose = require('mongoose')

const menuSchema = new mongoose.Schema({
    name :{
        type : String,
        required : true
    },
    price :{
        type : Number,
        required : true
    },
    taste :{
        type : String,
        enum : ['sour', 'sweet' , 'bitter' , 'spicy'],
        required: true
    },
    isDrink :{
        type : Boolean,
        default : false    // if no data is sent for this false will be taken
    },
    ingredients :{
        type : [String],   // array of strings
        default : []
    },
    orders:{
        type :Number,
        default : 0
    }
});

const myMenu  = mongoose.model('Menu' , menuSchema);
module.exports = myMenu;