const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const swaggerDocs = require('./swagger')
require('dotenv').config();

const app = express()
swaggerDocs(app)

app.use(cors())       
app.use(express.json())



// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB conectado'))
    .catch(err => console.error('Error al conectar MongoDB:', err))

// Rutas
const taskRoutes = require('./routes/taskRoutes')
const userRoutes = require('./routes/userRoutes')

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});
app.use('/auth', userRoutes)
app.use('/tasks', taskRoutes)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
})
