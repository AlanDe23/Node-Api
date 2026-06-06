
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = require("./app")
console.log("ACCESS SECRET:", process.env.JWT_ACCESS_SECRET)


const PORT = process.env.PORT || 4000

// Middleware
app.use(express.json())

// MongoDB
mongoose.connect(process.env.DB_URI)
const db = mongoose.connection

db.on('error', (error) => console.error(error))
db.on('open', () => console.log('Conectado a MongoDB'))

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API funcionando correctamente')
})

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`)
})
