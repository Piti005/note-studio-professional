import { Sun, Moon, Search, Notebook, User, LogOut, Filter } from 'lucide-react'
import { motion } from 'framer-motion'
import './Navbar.css'

const categories = ['All', 'Personal', 'Trabajo', 'Estudios', 'Ideas', 'Importante']

const Navbar = ({ theme, toggleTheme, searchQuery, setSearchQuery, user, onLoginClick, onLogout, selectedCategory, setSelectedCategory }) => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="navbar glass"
    >
      <div className="navbar-content">
        <div className="logo">
          <Notebook className="logo-icon text-indigo-500" size={28} />
          <h1 className="logo-text gradient-text hide-on-mobile">NoteStudio</h1>
        </div>

        <div className="search-container">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search notes..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-container">
          <Filter size={16} className="filter-icon" />
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat === 'All' ? '' : cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="nav-actions">
          {user ? (
            <button className="user-btn" onClick={onLogout} title="Cerrar sesión">
              <img src={user.photoURL || 'https://via.placeholder.com/32'} alt="Profile" className="user-avatar-mini" />
              <LogOut size={18} className="hide-on-desktop" />
              <span className="hide-on-mobile">Cerrar Sesión</span>
            </button>
          ) : (
            <button className="btn btn-primary" onClick={onLoginClick}>
              <User size={18} /> 
              <span className="hide-on-mobile">Iniciar Sesión</span>
            </button>
          )}
          
          <button 
            onClick={toggleTheme} 
            className="theme-toggle btn-secondary btn-icon"
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
