import { useState } from 'react'
import Login from './components/Login'
import Chat  from './components/Chat'

export default function App() {
  const [logged, setLogged] = useState(false)

  const handleLogout = () => {
    sessionStorage.removeItem('ac_session_id')
    setLogged(false)
  }

  return logged
    ? <Chat onLogout={handleLogout} />
    : <Login onLogin={() => setLogged(true)} />
}
