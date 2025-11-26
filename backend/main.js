// backend/server.js

// Express: framework para crear el servidor
const express = require("express");
// CORS: permite que el frontend pueda hacer peticiones al backend
const cors = require("cors");
// Path: sirve para manejar rutas de archivos y carpetas
const path = require("path");
// Creamos la aplicación Express (el servidor)
const app = express();

// Puerto donde se ejecutará el servidor
const PORT = 3000;

// Middlewares

// Habilita CORS para permitir conexiones entre frontend y backend
app.use(cors());
// Permite que el servidor reciba datos en formato JSON
app.use(express.json());

// SERVIR EL FRONTEND
// Ruta absoluta que apunta a la carpeta "frontend"
const publicPath = path.join(__dirname, "..", "frontend");
// Express servirá TODOS los archivos dentro de /frontend (HTML, CSS, JS)
app.use(express.static(publicPath));

//  API del backend (lo que consume el botón)
// Ruta GET que será consumida desde el frontend con Fetch API
app.get("/api/mensaje", (req, res) => {
  res.json({ msg: "Backend y Frontend funcionando juntos " });
});

// Cuando el usuario entra a http://localhost:3000
// se envía automáticamente el index.html del frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

// Iniciar servidor

// Se enciende el servidor y se muestra el mensaje en la consola
app.listen(PORT, () => {
  console.log(`Servidor backend en http://localhost:${PORT}`);
});
