const express = require('express');
const app = express();
const port = 3000;

// Para que entienda JSON
app.use(express.json());

// Array en memoria para guardar reportes
let reportes = [];
let idCounter = 1;

// Ruta POST /reportes
app.post('/reportes', (req, res) => {
  const nuevoReporte = {
    id: idCounter++,
    tipo: req.body.tipo,
    descripcion: req.body.descripcion
  };
  reportes.push(nuevoReporte);
  res.json({ mensaje: 'Reporte registrado', reporte: nuevoReporte });
});

// Ruta GET /reportes
app.get('/reportes', (req, res) => {
  res.json(reportes);
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor ejecutándose en puerto ${port}`);
});
