const express = require('express');
const app = express();
const PORT = 3001;

// Datos de ejemplo en memoria
const usuarios = [
  { id: 1, nombre: 'Juan', apellido: 'Pérez', correo: 'juan@example.com', direccion: 'Calle 123' },
  { id: 2, nombre: 'Ana', apellido: 'García', correo: 'ana@example.com', direccion: 'Avenida 456' },
  { id: 3, nombre: 'Luis', apellido: 'Martínez', correo: 'luis@example.com', direccion: 'Carrera 789' }
];

// GET /usuario/:id
app.get('/usuario/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }
  res.json(usuario);
});

app.listen(PORT, () => {
  console.log(`Usuarios-Service corriendo en puerto ${PORT}`);
});
