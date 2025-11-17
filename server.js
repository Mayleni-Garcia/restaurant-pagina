const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const port = 4000; // Puerto cambiado a 4000

// Procesar datos del formulario
app.use(bodyParser.urlencoded({ extended: true }));

// Carpeta pública (HTML, CSS, JS, imágenes)
app.use(express.static(path.join(__dirname, "public")));

// Conexión a la base de datos
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // tu contraseña de MySQL
  database: "burger_company"
});

db.connect((err) => {
  if (err) throw err;
  console.log("Conectado a la base de datos MySQL");
});

// Ruta para guardar reservas
app.post("/reservar", (req, res) => {
  const { nombre, email, fecha, hora, personas } = req.body;
  const sql = "INSERT INTO reservas (nombre, email, fecha, hora, personas) VALUES (?, ?, ?, ?, ?)";
  
  db.query(sql, [nombre, email, fecha, hora, personas], (err, result) => {
    if (err) {
      console.error(err);
      return res.send("Error al guardar la reserva 😢");
    }
    res.send("Reserva realizada con éxito 😃");
  });
});

// Servir el HTML principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
