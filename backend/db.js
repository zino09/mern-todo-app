const mongoose = require ('mongoose');
require ('dotenv').config();


// Connect to MongoDb 

mongoose.connect(process.env.MONGO_URI);

// Define the schema for the todo 

const todoSchema= new mongoose.Schema({

    title: String,
    description: String,
    completed:{
        type: Boolean,
        default: false,
    },
});


// Create the model from the schema

const Todo= mongoose.model('Todo' , todoSchema);

module.exports={
    Todo
};