const postModel = require("../models/postModel");
const userModel = require("../models/userModel");

const router = require("express").Router();

const dotenv = require('dotenv').config();

const jwt = require('jsonwebtoken');
const secret = process.env.SECRET_KEY;

router.get('/', async (req,res) => {
    if(!req.cookies.usertoken){
        res.redirect('/');
    }else{
        let tokenVerification = jwt.verify(req.cookies.usertoken, secret);
        const user = await userModel.findOne({email: tokenVerification.email});
        let allUserPosts = await postModel.find({ user : user._id}) || [];
        res.render('homePage', {name : user.firstname , allUserPosts})
    }
})

router.post('/userPostCreation', async (req,res) => {
    let tokenVerification = jwt.verify(req.cookies.usertoken, secret);
    let {newPostTitle, newPostBrief}  = req.body;
    const user = await userModel.findOne({email: tokenVerification.email});
    let newPost = new postModel({title: newPostTitle, brief: newPostBrief , user: user._id});
    await newPost.save();
    user.posts.push(newPost);
    await user.save();
    res.redirect('/Home');
})

module.exports = router;
