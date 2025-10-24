# Pedidos-Service

## Uso

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Inicia el servicio:
   ```bash
   node index.js
   ```

El servicio estará disponible en `http://localhost:3002`.

### Endpoint disponible
- `POST /pedido` — Crea un pedido validando el usuario en Usuarios-Service.

#### Ejemplo de petición
```json
{
  "user_id": 1,
  "producto": "Laptop"
}
```
