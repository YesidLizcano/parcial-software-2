const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3002;

app.use(express.json());

let pedidos = [];
let nextPedidoId = 1;

// POST /pedido
app.post('/pedido', async (req, res) => {
  const { user_id, producto } = req.body;
  if (!user_id || !producto) {
    return res.status(400).json({ error: 'user_id y producto son requeridos' });
  }
  try {
    // Consultar Usuarios-Service
    const response = await axios.get(`http://localhost:3001/usuario/${user_id}`);
    const usuario = response.data;
    const pedido = {
      id_pedido: nextPedidoId++,
      nombre_cliente: usuario.nombre + ' ' + usuario.apellido,
      producto
    };
    pedidos.push(pedido);
    res.status(201).json(pedido);
  } catch (error) {
    res.status(404).json({ error: 'Usuario no encontrado' });
  }
});

app.listen(PORT, () => {
  console.log(`Pedidos-Service corriendo en puerto ${PORT}`);
});
