const sqlite3 = require('better-sqlite3')
const path = require('path')
const dbpath = path.resolve(__dirname, 'xonact.db')
console.log('Database Connected')
const db = new sqlite3(dbpath)
module.exports = db