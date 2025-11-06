const express = require('express');
const router = express.Router();
const authController = require('../controller/authcontroller')

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const isValidUser = await authController.checkLogin(username, password);
        res.send(isValidUser);
    } 
    catch(e) {
        console.log(e.message);
        res.status(400).send(e.message);   // ✅ send error to client
    }
});


// POST
router.post('/signup', async (req, res) => {
    const newAccount = await authController.createAccount()
    res.send(newAccount);
});

module.exports = router;
