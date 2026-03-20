# Tasks API - Pipeline CI/CD

![CI Pipeline](https://github.com/TU_USUARIO/TU_REPO/actions/workflows/ci.yml/badge.svg)

API REST para gestion de tareas con Node.js/Express y PostgreSQL.

## Instalacion Local

npm install
copy .env.example .env
npm start

## Docker

docker-compose up --build

## Endpoints

| Metodo | Ruta           | Descripcion         |
|--------|----------------|---------------------|
| GET    | /health        | Estado del servidor |
| GET    | /api/tasks     | Listar tareas       |
| POST   | /api/tasks     | Crear tarea         |
| PUT    | /api/tasks/:id | Actualizar tarea    |
| DELETE | /api/tasks/:id | Eliminar tarea      |

## Autores

- Tu Nombre - tu_usuario
