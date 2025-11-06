const db = require('../models/setup')

async function checkLogin(cUsername,cPass){
    const [{username, pass}] = db.prepare(`SELECT username, pass FROM "user" WHERE username = ?`).all(cUsername);

    if (!username){
        throw new Error('Invalid Username')
    }

    if (pass !== cPass){
        throw new Error('Invalid Password')
    }

    return 'Login Successful'
}

async function createAccount(){
    return "account created"
}

module.exports = {
    checkLogin,createAccount
}