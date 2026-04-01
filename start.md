# Notas App - Guía de Inicio

## Requisitos Previos

- Node.js 18+ instalado
- Docker y Docker Compose instalados

## Opción 1: Ejecutar con Docker (Recomendado)

```bash
# Construir y levantar los contenedores
docker compose up --build

# Para background
docker compose up -d --build

# Ver logs
docker compose logs -f

# Detener servicios
docker compose down
```

**Puertos:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## Opción 2: Ejecutar Localmente

### Instalar dependencias

```bash
# Servidor
cd server
npm install

# Cliente
cd client
npm install
```

### Iniciar servicios

```bash
# Terminal 1 - Servidor (puerto 3000)
cd server
npm start

# Terminal 2 - Cliente (puerto 5173)
cd client
npm run dev
```

## Uso de la Aplicación

1. Abre http://localhost:5173 en tu navegador
2. Crea notas con título y contenido
3. Edita o elimina notas existentes

## API Endpoints

- `GET /api/notes` - Listar todas las notas
- `POST /api/notes` - Crear nota
- `PUT /api/notes/:id` - Actualizar nota
- `DELETE /api/notes/:id` - Eliminar nota
