# TP-01 — API REST (Products)

API REST hecha con **NestJS** para gestionar productos.  
Los datos se guardan **en memoria** (un arreglo en el servicio): se reinician al apagar el servidor.

---

## Qué incluye

| Feature | Detalle |
|--------|---------|
| CRUD completo | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| Recurso | `Products` |
| Persistencia | Arreglo en memoria (temporal) |
| Documentación | Swagger UI |

---

## Requisitos

- Node.js 18+
- Yarn (o npm)

---

## Instalación

```bash
yarn install
```

---

## Cómo correr el proyecto

```bash
# Modo desarrollo (recomendado — recarga al guardar)
yarn start:dev

# Modo normal
yarn start

# Producción
yarn build
yarn start:prod
```

La API queda en: **http://localhost:3000**

---

## Swagger (documentación interactiva)

Abrí el navegador en:

| Recurso | URL |
|---------|-----|
| UI de Swagger | [http://localhost:3000/api](http://localhost:3000/api) |
| Spec JSON | [http://localhost:3000/api-json](http://localhost:3000/api-json) |
| Spec YAML | [http://localhost:3000/api-yaml](http://localhost:3000/api-yaml) |

Desde la UI podés probar todos los endpoints sin Postman.

---

## Modelo: Product

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | `number` | ID autoincremental (lo genera el servidor) |
| `name` | `string` | Nombre del producto |
| `description` | `string` | Descripción |
| `price` | `number` | Precio unitario |
| `stock` | `number` | Cantidad disponible |

---

## Endpoints

Base URL: `http://localhost:3000/products`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/products` | Listar todos los productos |
| `GET` | `/products/:id` | Obtener un producto por ID |
| `POST` | `/products` | Crear un producto |
| `PUT` | `/products/:id` | Actualizar un producto |
| `PATCH` | `/products/:id` | Actualizar parcialmente un producto |
| `DELETE` | `/products/:id` | Eliminar un producto |

---

## Ejemplos rápidos (cURL)

### Crear un producto

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Notebook Lenovo IdeaPad",
    "description": "Notebook de 15 pulgadas con 16GB RAM y SSD de 512GB",
    "price": 1200.5,
    "stock": 25
  }'
```

### Listar productos

```bash
curl http://localhost:3000/products
```

### Obtener por ID

```bash
curl http://localhost:3000/products/1
```

### Actualizar (PATCH)

```bash
curl -X PATCH http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{ "stock": 50 }'
```

### Eliminar

```bash
curl -X DELETE http://localhost:3000/products/1
```

---

## Estructura del proyecto

```text
src/
├── main.ts                      # Bootstrap + Swagger
├── app.module.ts
└── products/
    ├── products.controller.ts   # Rutas HTTP
    ├── products.service.ts      # Lógica + arreglo en memoria
    ├── products.module.ts
    ├── dto/
    │   ├── create-product.dto.ts
    │   └── update-product.dto.ts
    └── entities/
        └── product.entity.ts
```

---

## Notas

- Si pedís un producto que no existe, la API responde **404**.
- Al reiniciar el servidor, **se pierden todos los datos** (es intencional: storage en memoria).

---

Hecho con [NestJS](https://nestjs.com/) · TP-01 API REST
