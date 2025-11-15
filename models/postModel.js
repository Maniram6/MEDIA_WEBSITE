const dotenv = require('dotenv').config();

const mongoose = require('mongoose');



let postSchema = mongoose.Schema({
    title : {
        type:String,
    },
    brief : {
        type:String,
    },
    user : {
        type: mongoose.SchemaTypes.ObjectId,
        ref: 'user',
    }
});


module.exports = mongoose.model('post', postSchema);