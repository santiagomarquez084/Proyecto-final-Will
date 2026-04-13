# Tienda de Celulares - API CRUD

Proyecto backend para una tienda de celulares hecho con Node.js, Express y MongoDB.

## Estructura

- `app.js` - punto de entrada del servidor
- `config/db.js` - conexión a MongoDB
- `models/Producto.js` - modelo de celulares
- `controllers/producto.controller.js` - lógica CRUD
- `routes/producto.routes.js` - rutas de la API
- `seed.js` - datos de ejemplo para poblar la base de datos

## Requisitos

- Node.js instalado
- MongoDB corriendo localmente o una URI de MongoDB Atlas

## Configuración

1. Copia el archivo `.env` y confirma estos valores:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/tienda_db
```

2. Instala dependencias:

```bash
npm install
```

3. Ejecuta en modo desarrollo:

```bash
npm run dev
```

## Ejecutar datos de ejemplo

Para insertar celulares de ejemplo en la base de datos:

```bash
npm run seed
```

## Rutas disponibles

- `GET /api/productos` - lista todos los celulares
- `GET /api/celulares` - alias para listar celulares
- `GET /api/productos/:id` - obtiene un celular por ID
- `POST /api/productos` - crea un nuevo celular
- `PUT /api/productos/:id` - actualiza un celular
- `DELETE /api/productos/:id` - elimina un celular

## Ejemplo de creación

POST `http://localhost:3000/api/productos`

Body JSON:

```json
{
  "nombre": "Galaxy S24",
  "marca": "Samsung",
  "modelo": "S24",
  "precio": 3200000,
  "descripcion": "Celular Samsung con cámara profesional.",
  "stock": 10
}
```

## Notas

- `.env` está excluido de Git gracias a `.gitignore`
- Se creó un alias `/api/celulares` para que quede claro que la API es de venta de celulares
