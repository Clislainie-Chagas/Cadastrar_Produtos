
require('dotenv').config()
const express = require('express')
const routes = require('./Routes')

const app = express()

app.use(express.json())
app.use(routes)

if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI não definida no ambiente')
}

if (!process.env.PORT) {
    throw new Error('PORT não definida no ambiente')
}

module.exports = app