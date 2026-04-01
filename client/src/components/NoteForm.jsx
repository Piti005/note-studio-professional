import { Plus, Save, X, Type, FileText, Tag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './NoteForm.css'

const categories = ['Personal', 'Trabajo', 'Estudios', 'Ideas', 'Importante']

const NoteForm = ({ onSubmit, title, setTitle, content, setContent, editingId, onCancel, category, setCategory, newCategory, setNewCategory }) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="note-form-container glass"
    >
      <div className="form-header">
        <div className="form-icon">
          {editingId ? <Plus className="rotate-45" size={20} /> : <Plus size={20} />}
        </div>
        <h2 className="form-title">{editingId ? 'Edit Your Note' : 'Create New Note'}</h2>
      </div>

      <form onSubmit={onSubmit} className="note-form">
        <div className="input-group">
          <Type className="input-icon" size={18} />
          <input
            type="text"
            placeholder="Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-field"
            required
          />
        </div>

        <div className="category-selector">
          <Tag size={18} className="input-icon" />
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            <option value="">Seleccionar categoría</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
            <option value="other">+ Nueva categoría</option>
          </select>
          {category === 'other' && (
            <input
              type="text"
              placeholder="Nueva categoría..."
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="input-field new-category-input"
            />
          )}
        </div>

        <div className="input-group textarea-group">
          <FileText className="input-icon" size={18} />
          <textarea
            placeholder="Write your thoughts here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="input-field textarea"
            required
          />
        </div>

        <div className="form-actions">
          <AnimatePresence>
            {editingId && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                type="button"
                onClick={onCancel}
                className="btn btn-secondary"
              >
                <X size={18} />
                Cancel
              </motion.button>
            )}
          </AnimatePresence>
          
          <button type="submit" className="btn btn-primary">
            <Save size={18} />
            {editingId ? 'Update Note' : 'Save Note'}
          </button>
        </div>
      </form>
    </motion.section>
  )
}

export default NoteForm
