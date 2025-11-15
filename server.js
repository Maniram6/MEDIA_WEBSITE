// Requiring npm packages
const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const cookieParser = require('cookie-parser');


// Requiring Local Modules
const loginRoute = require('./routes/login');
const userCreationRoute = require('./routes/userCreation');
const homeRoute = require('./routes/home');
const autheticateErrorRoute = require('./routes/authenticateError');



// Server listening port
const port = process.env.PORT || 5000;

// Converting req.body received from request to JSON
app.use(express.json());
app.use(express.urlencoded({extended : true}));
// Static Files
app.use(express.static(`${__dirname}/public`))
//Setting ejs view engine {Require ejs package}
app.set("view engine", 'ejs');
// For Reading Cookies
app.use(cookieParser());


// Routes
app.use('/', loginRoute );
app.use('/userCreation', userCreationRoute);
app.use('/Home', homeRoute);
app.use('/AuthenticateError', autheticateErrorRoute);



// Running the server
app.listen(port, () => {
    console.log(`Server is listening on port: ${port}
        http://127.0.0.1:${port}`);  
})