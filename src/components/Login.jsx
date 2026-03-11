import { useState } from 'react'

const CREDENTIALS = [
  { user: 'demo',     pass: 'neodrive2024' },
  { user: 'neodrive', pass: 'demo@2024'    },
  { user: 'admin',    pass: 'autocerto'    },
]

export default function Login({ onLogin }) {
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    const ok = CREDENTIALS.some(c => c.user === user.trim().toLowerCase() && c.pass === pass)
    if (ok) {
      onLogin()
    } else {
      setError('Usuário ou senha incorretos')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black p-4 relative overflow-hidden">
      {/* Background Image - Lamborghini Aventador */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://wallpapers.com/images/high/sports-car-black-aventador-gjzeqhgtjy2s1lcw.webp"
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/80"></div>
      </div>

      {/* Login Container */}
      <div className="w-full max-w-md relative z-20">

        {/* Logo/Brand Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-xl mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M8 11l3 3 5-5"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">AutoCerto</h1>
          <p className="text-gray-400 text-sm">Sales Intelligence Unit</p>
        </div>

        {/* Login Card */}
        <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8">

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Field */}
            <div>
              <div className="flex items-center w-full bg-gray-800 border border-gray-600 rounded-lg focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-500/20 transition-all overflow-hidden">
                <div className="pl-4 pr-3 flex items-center justify-center text-gray-400">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={user}
                  onChange={(e) => { setUser(e.target.value); setError('') }}
                  placeholder="Login"
                  autoComplete="username"
                  className="w-full bg-transparent text-white py-3.5 pr-4 focus:outline-none placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center w-full bg-gray-800 border border-gray-600 rounded-lg focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-500/20 transition-all overflow-hidden relative">
                <div className="pl-4 pr-3 flex items-center justify-center text-gray-400">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </div>
                <input
                  type={show ? 'text' : 'password'}
                  value={pass}
                  onChange={(e) => { setPass(e.target.value); setError('') }}
                  placeholder="Senha"
                  autoComplete="current-password"
                  className="w-full bg-transparent text-white py-3.5 pr-14 focus:outline-none placeholder:text-gray-500"
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {show ? (
                      <>
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </>
                    ) : (
                      <>
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-900/30 border border-red-500/50 text-red-200 rounded-lg px-4 py-3 flex items-center gap-3 text-sm">
                <svg className="w-5 h-5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!user || !pass || loading}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3.5 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M21 12a9 9 0 1 1-6.22-8.56"/>
                  </svg>
                  Autenticando...
                </span>
              ) : (
                'Entrar'
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-xs">Engineered by IaDentalFlow</p>
        </div>
      </div>
    </div>
  )
}
