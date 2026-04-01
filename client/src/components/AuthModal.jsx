import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Lock, User, LogIn, UserPlus, Loader2 } from 'lucide-react'
import { signInWithGoogle, signInWithEmail, registerWithEmail, logOut } from '../firebase'
import './AuthModal.css'

const AuthModal = ({ isOpen, onClose, isLoggedIn, user, onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGoogleLogin = async () => {
    try {
      setError('')
      setLoading(true)
      const result = await signInWithGoogle()
      onLogin(result.user)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEmailAuth = async (e) => {
    e.preventDefault()
    try {
      setError('')
      setLoading(true)
      let result
      if (isLoginView) {
        result = await signInWithEmail(email, password)
      } else {
        result = await registerWithEmail(email, password)
      }
      onLogin(result.user)
      onClose()
    } catch (err) {
      setError(getErrorMessage(err.code))
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await logOut()
      onLogin(null)
    } catch (err) {
      setError(err.message)
    }
  }

  const getErrorMessage = (code) => {
    const messages = {
      'auth/email-already-in-use': 'El correo ya está registrado',
      'auth/invalid-email': 'Correo inválido',
      'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
      'auth/user-not-found': 'Usuario no encontrado',
      'auth/wrong-password': 'Contraseña incorrecta',
      'auth/invalid-credential': 'Credenciales inválidas',
      'auth/popup-closed-by-user': 'Ventana cancelada'
    }
    return messages[code] || 'Error de autenticación'
  }

  if (!isOpen) return null

  if (isLoggedIn) {
    return (
      <AnimatePresence>
        <motion.div 
          className="modal-overlay" 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="modal-content glass" 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={e => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose}><X size={20} /></button>
            <div className="user-profile">
              <img src={user?.photoURL || 'https://via.placeholder.com/100'} alt="Profile" className="user-avatar" />
              <h3>{user?.displayName || 'Usuario'}</h3>
              <p>{user?.email}</p>
            </div>
            <button className="btn btn-primary" onClick={handleLogout}>Cerrar Sesión</button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <AnimatePresence>
      <motion.div 
        className="modal-overlay" 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="modal-content glass" 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
          
          <h2 className="gradient-text">{isLoginView ? 'Bienvenido' : 'Crear Cuenta'}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            {isLoginView ? 'Ingresa a tu cuenta' : 'Regístrate para continuar'}
          </p>

          <button className="btn btn-google" onClick={handleGoogleLogin} disabled={loading}>
            <img src="https://www.google.com/favicon.ico" alt="Google" width="20" height="20" />
            {loading ? <Loader2 className="spin" size={20} /> : 'Continuar con Google'}
          </button>

          <div className="divider"><span>o</span></div>

          <form onSubmit={handleEmailAuth}>
            <div className="input-group">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                placeholder="Correo electrónico" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <Lock size={18} className="input-icon" />
              <input 
                type="password" 
                placeholder="Contraseña" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            {error && <p className="error-msg">{error}</p>}

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <Loader2 className="spin" size={20} /> : isLoginView ? <><LogIn size={18} /> Iniciar Sesión</> : <><UserPlus size={18} /> Registrarse</>}
            </button>
          </form>

          <p className="switch-view">
            {isLoginView ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
            <button onClick={() => { setIsLoginView(!isLoginView); setError('') }}>
              {isLoginView ? 'Regístrate' : 'Inicia sesión'}
            </button>
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default AuthModal
