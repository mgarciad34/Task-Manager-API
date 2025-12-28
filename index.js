const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const path = require('path')
const swaggerDocs = require('./swagger')
require('dotenv').config()

const app = express()

/* =====================
   MIDDLEWARES
===================== */
app.use(cors())
app.use(express.json())

/* =====================
   RUTAS API
===================== */
const taskRoutes = require('./routes/taskRoutes')
const userRoutes = require('./routes/userRoutes')

app.use('/auth', userRoutes)
app.use('/tasks', taskRoutes)

/* =====================
   SWAGGER
===================== */
swaggerDocs(app)

/* =====================
   ARCHIVOS ESTÁTICOS (WEB)
===================== */
app.use(express.static(path.resolve("public")));
app.get("/docs", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "docs.html"));
});


/* =====================
   CONEXIÓN A MONGODB
===================== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error al conectar MongoDB:', err))

/* =====================
   SERVIDOR
===================== */
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`)
})
