const db = require('../models/setup')
const {instagramScrapper} = require('../service/creatorService')

const recomendedCreators = (req, res) => {
    const creatorsProfile = db.prepare(`SELECT profile_pic, first_name, last_name, description, rating FROM creator`).all()
    const media = db.prepare(`SELECT type, url FROM creator`).all()
    const metrics = db.prepare(`SELECT profile_pic, first_name, last_name, description, rating FROM creator`).all()
    console.log(allCreators)
    // after creting tokens of user
    // const allCreators = db.prepare(`SELECT profile_pic, first_name, last_name, description, rating FROM creator WHERE domain="${token.domain}"`)
}

const registerCreator = (req,res) =>{
    console.log('got a call to register creator')
    const userId = req.body.userId
    console.log(userId)
    const response = instagramScrapper(userId)

}

module.exports = {
    recomendedCreators,
    registerCreator
}