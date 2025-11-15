const userModel = require("../models/userModel");
const dotenv = require('dotenv').config();

const bcrypt = require('bcrypt');
const saltRounds = 10;
// const saltRounds = process.env.SALTROUND || 10;  -- While using this, giving error like "Error at creating a salt : Error: rounds must be a number"

const router = require("express").Router();

router.get('/', (req,res) => {
    res.render("userCreationPage")
})

router.post('/', (req,res) => {

    let {firstname, lastName, Password, confirmPassword, imageUrl,email,mobileNo,username} = req.body;

    if(Password === confirmPassword){
        
        bcrypt.genSalt(saltRounds, function(err, salt) {
            if(err){
                console.log(saltRounds,salt, typeof(Password), typeof(salt));
                
                console.log("Error at creating a salt :", err);
            } else {
                bcrypt.hash(Password, salt, async function(err, hash) {
                if(!err){
                    console.log('Came here 4');
                    let data = await userModel.create({
                            firstname, lastName, Password : hash , confirmPassword, imageUrl,email,mobileNo,username
                    })
                    console.log(`New User Registered`);
                        
                    res.redirect('/Home');
                }else{
                    console.log("Error at creating a hash :",err);     
                }});
            }
        });
    } else{
        // let errorMessage = "Provide passwords didnot match with each other! Please re-try Dude"
        res.redirect('/AuthenticateError')
    }
});    


module.exports = router;
