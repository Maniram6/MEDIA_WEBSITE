const dotenv = require('dotenv').config();

const mongoose = require('mongoose');

mongoose.connect(`${process.env.DB_TYPE}://${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.SID}`);


let userSchema = mongoose.Schema({
    firstname: {
        type: String
    },
    lastName: {
        type: String
    },
    Password: {
        type: String
    },
    imageUrl: {
        type: String,
        default: "../public/images/profileDefault.jpeg",
    },
    email: {
        type: String
    },
    mobileNo: {
        type: Number
    },
    username: {
        type: String
    },
    posts : [
        { type: mongoose.SchemaTypes.ObjectId,
        ref: 'post'},
    ]
});


module.exports = mongoose.model("user", userSchema);
