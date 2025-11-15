const router = require("express").Router();

router.get('/', (req,res) => {
    let errorMessage = "Oops! Entered Details are wrong Darling"
    res.render('authenticateErrorPage', {errorMessage})
})

module.exports = router;
