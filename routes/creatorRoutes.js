const app = require('express')
const router = app.Router()
const creatorController = require('../controller/creatorsController')
router.get('/creators', creatorController.recomendedCreators)
router.post('/register-creator', creatorController.registerCreator)
module.exports = router