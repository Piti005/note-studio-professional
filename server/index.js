import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

let notes = [
  { id: 1, title: 'Bienvenido', content: 'Esta es tu primera nota. Editala o eliminarla.' },
  { id: 2, title: 'Tareas pendientes', content: '1. Aprender React\n2. Crear mas notas\n3. Disfrutar!' }
]
let nextId = 3

app.get('/api/notes', (req, res) => {
  res.json(notes)
})

app.post('/api/notes', (req, res) => {
  const { title, content } = req.body
  const newNote = { id: nextId++, title, content }
  notes.push(newNote)
  res.status(201).json(newNote)
})

app.put('/api/notes/:id', (req, res) => {
  const { id } = req.params
  const { title, content } = req.body
  const index = notes.findIndex(n => n.id === parseInt(id))
  
  if (index !== -1) {
    notes[index] = { ...notes[index], title, content }
    res.json(notes[index])
  } else {
    res.status(404).json({ error: 'Nota no encontrada' })
  }
})

app.delete('/api/notes/:id', (req, res) => {
  const { id } = req.params
  const index = notes.findIndex(n => n.id === parseInt(id))
  
  if (index !== -1) {
    notes.splice(index, 1)
    res.json({ success: true })
  } else {
    res.status(404).json({ error: 'Nota no encontrada' })
  }
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`)
})
