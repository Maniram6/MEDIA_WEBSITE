const userModel = require("../models/userModel");

const bcrypt = require('bcrypt');

const dotenv = require('dotenv').config();

const jwt = require('jsonwebtoken');
const secret = process.env.SECRET_KEY;

const router = require("express").Router();

router.get('/', (req,res) => {
    if(req.cookies){
        res.clearCookie('usertoken');
    }
    res.render("loginPage")
})


router.post('/', async (req,res) => { 

    let data= await userModel.findOne({ email : req.body.email });

    if(data){
        bcrypt.compare(req.body.password, data.Password, function(err, result) {
            if(result){
                // console.log("Valid USer");
                let token = jwt.sign({ exp: Math.floor(Date.now() / 1000) + (60), email: req.body.email}, secret);
                res.clearCookie('usertoken');
                res.cookie('usertoken', token);
                res.redirect('/Home')
            } else {
                // console.log("InValid USer");
                console.log(err);
                
                res.redirect('/AuthenticateError')
            }
        });
    } else {
        res.redirect('/AuthenticateError')
    }    
      
})

// Temp route to do some basic operations
// router.get('/temp', async (req,res)=>{
//     let data = await userModel.findOne({email: "mani@abbabo.com"});
//     data.posts.pop();
//     data.save();
//     console.log(data.posts);
// })



module.exports = router;
