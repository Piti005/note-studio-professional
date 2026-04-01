# Notas App

Una aplicación web moderna para gestionar notas personales, desarrollada con React y Node.js.

## Características

- Crear, editar y eliminar notas
- Interfaz intuitiva y responsiva
- API REST para gestión de datos
- Docker para despliegue

## Tecnologías

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Contenedores**: Docker + Docker Compose

## Estructura del Proyecto

```
├── client/           # Aplicación React
│   ├── src/         # Código fuente
│   ├── package.json # Dependencias
│   └── Dockerfile   # Imagen Docker
├── server/          # Servidor API
│   ├── index.js     # Servidor Express
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── start.md
└── README.md
```

## Requisitos

- Node.js 18+
- Docker Desktop
- Docker Compose

## API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/notes` | Listar todas las notas |
| POST | `/api/notes` | Crear nueva nota |
| PUT | `/api/notes/:id` | Actualizar nota |
| DELETE | `/api/notes/:id` | Eliminar nota |

## Puertos

| Servicio | Puerto |
|----------|--------|
| Frontend | 5173 |
| Backend | 3000 |

## Licencia

MIT
