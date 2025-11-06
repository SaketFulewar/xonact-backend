const express = require('express')
require('dotenv').config()
const { env } = require('process')
const app = express()

const db = require('./models/setup')
const authRoutes = require('./routes/auth')
const creatorRoutes = require('./routes/creatorRoutes')
const PORT = env.PORT || 3000   

app.use(express.json()) 
app.use(express.urlencoded({ extended: true }));

app.use(authRoutes) 
app.use(creatorRoutes)

app.listen(PORT, () => {
    console.log(`Server started at port -> ${PORT}`)
})
