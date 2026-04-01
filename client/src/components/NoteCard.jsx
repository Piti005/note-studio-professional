import { Edit2, Trash2, Copy, Check, Clock, Download, Tag, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { jsPDF } from 'jspdf'
import './NoteCard.css'

const NoteCard = ({ note, onEdit, onDelete }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(`${note.title}\n${note.content}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const exportAsMarkdown = () => {
    const content = `# ${note.title}\n\n${note.content}`
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${note.title.replace(/\s+/g, '_')}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportAsPDF = () => {
    const doc = new jsPDF()
    const category = note.category || 'Sin categoría'
    
    doc.setFontSize(18)
    doc.text(note.title, 20, 20)
    
    doc.setFontSize(10)
    doc.setTextColor(128, 128, 128)
    doc.text(`Categoría: ${category}`, 20, 30)
    doc.text(`ID: ${note.id}`, 20, 36)
    
    doc.setFontSize(12)
    doc.setTextColor(0, 0, 0)
    
    const splitText = doc.splitTextToSize(note.content, 170)
    doc.text(splitText, 20, 48)
    
    doc.save(`${note.title.replace(/\s+/g, '_')}.pdf`)
  }

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="note-card glass"
    >
      <div className="card-header">
        <h3 className="card-title">{note.title}</h3>
        <div className="card-actions">
          <button onClick={handleCopy} className="action-btn" title="Copy">
            {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
          </button>
          <button onClick={exportAsMarkdown} className="action-btn" title="Export MD">
            <Download size={16} />
          </button>
          <button onClick={exportAsPDF} className="action-btn" title="Export PDF">
            <FileText size={16} />
          </button>
          <button onClick={() => onEdit(note)} className="action-btn" title="Edit">
            <Edit2 size={16} />
          </button>
          <button onClick={() => onDelete(note.id)} className="action-btn delete" title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <div className="card-content">
        <p>{note.content}</p>
      </div>

      <div className="card-footer">
        {note.category && (
          <div className="card-category">
            <Tag size={12} />
            <span>{note.category}</span>
          </div>
        )}
        <div className="card-meta">
          <Clock size={12} className="text-muted" />
          <span>ID: {note.id}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default NoteCard
