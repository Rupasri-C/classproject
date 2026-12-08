const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must be more than 3 letter"]
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase:true,
        minlength: [6, "pssword must be more than 6"]

    },
    password: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true
    },
    role: {
        type:String,
        default:"user"
    },
    profilePhotoKey:{
        type: String,
        default: null
    }
})

module.exports = mongoose.model("User", userSchema);