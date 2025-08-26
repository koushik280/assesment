const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required:true,
       
    },
    email: {
        type: String,
        required:true,
        unique: true,
        
    },
    role:{
        type:String,
        default:'user'
    },
    password: {
        type: String,
        required:true,
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
    
});

// Create and export the model
const User = mongoose.model('User', userSchema);
module.exports = User;
