import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import NoteCard from './components/NoteCard'
import NoteForm from './components/NoteForm'
import AuthModal from './components/AuthModal'
import { logOut, onAuthStateChanged } from './firebase'
import { auth } from './firebase'
import { Sparkles } from 'lucide-react'

function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')
  const [searchQuery, setSearchQuery] = useState('')
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [category, setCategory] = useState('')
  const [newCategory, setNewCategory] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  useEffect(() => {
    fetchNotes()
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
    
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
    })
    return () => unsubscribe()
  }, [theme])

  const handleLogin = (firebaseUser) => {
    setUser(firebaseUser)
  }

  const handleLogout = async () => {
    try {
      await logOut()
      setUser(null)
    } catch (err) {
      console.error('Error al cerrar sesión:', err)
    }
  }

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const fetchNotes = async () => {
    try {
      setIsLoading(true)
      const res = await fetch('/api/notes')
      const data = await res.json()
      setNotes(data)
    } catch (err) {
      console.error('Error fetching notes:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    const finalCategory = category === 'other' ? newCategory : category
    const note = { title, content, category: finalCategory }
    
    try {
      if (editingId) {
        await fetch(`/api/notes/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(note)
        })
        setEditingId(null)
      } else {
        await fetch('/api/notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(note)
        })
      }
      setTitle('')
      setContent('')
      setCategory('')
      setNewCategory('')
      fetchNotes()
    } catch (err) {
      console.error('Error saving note:', err)
    }
  }

  const handleEdit = (note) => {
    setTitle(note.title)
    setContent(note.content)
    setEditingId(note.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return
    try {
      await fetch(`/api/notes/${id}`, { method: 'DELETE' })
      fetchNotes()
    } catch (err) {
      console.error('Error deleting note:', err)
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setTitle('')
    setContent('')
    setCategory('')
    setNewCategory('')
  }

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || note.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <>
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery}
        user={user}
        onLoginClick={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      
      <div className="app-container">
        <main>
        <NoteForm 
          onSubmit={handleSubmit}
          title={title}
          setTitle={setTitle}
          content={content}
          setContent={setContent}
          editingId={editingId}
          onCancel={cancelEdit}
          category={category}
          setCategory={setCategory}
          newCategory={newCategory}
          setNewCategory={setNewCategory}
        />

        <div className="notes-section">
          <div className="section-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
            <h2 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 700 }}>My Collection</h2>
            <div className="badge glass" style={{ padding: '0.5rem 1rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 600 }}>
              {filteredNotes.length} Note{filteredNotes.length !== 1 ? 's' : ''}
            </div>
          </div>

          {isLoading ? (
            <div className="loading" style={{ textAlign: 'center', padding: '4rem' }}>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ display: 'inline-block', marginBottom: '1rem' }}
              >
                <Sparkles size={40} className="text-indigo-500" />
              </motion.div>
              <p style={{ color: 'var(--text-secondary)' }}>Curating your thoughts...</p>
            </div>
          ) : filteredNotes.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="empty-state glass" 
              style={{ textAlign: 'center', padding: '5rem 2rem', borderRadius: '24px' }}
            >
              <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✨</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No notes found</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Try a different search or create your first note above!</p>
            </motion.div>
          ) : (
            <div className="notes-grid">
              <AnimatePresence>
                {filteredNotes.map((note) => (
                  <NoteCard 
                    key={note.id} 
                    note={note} 
                    onEdit={handleEdit} 
                    onDelete={handleDelete} 
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
    </div>

      <footer style={{ marginTop: '5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        <p>© 2026 NoteStudio Professional. All rights reserved.</p>
      </footer>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)}
        isLoggedIn={!!user}
        user={user}
        onLogin={handleLogin}
      />
    </>
  )
}

export default App
