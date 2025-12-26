const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const app = express()

app.use(cors())       
app.use(express.json())
require('dotenv').config();


// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB conectado'))
    .catch(err => console.error('Error al conectar MongoDB:', err))

// Rutas
const taskRoutes = require('./routes/taskRoutes')
const userRoutes = require('./routes/userRoutes')

app.use('/tasks', taskRoutes)
app.use('/auth', userRoutes)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
})
