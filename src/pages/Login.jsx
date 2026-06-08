import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Lock, Eye, EyeOff, AlertCircle, CheckCircle2, BookOpen, BarChart3, FileText } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

const DEMO_CREDENTIALS = {
  admin: { username: 'admin', password: 'admin123', nama: 'Administrator', role: 'admin' },
  guru:  { nip: '197001000001', password: 'guru123', nama: 'Ahmad Fauzi, S.Kom', role: 'guru' },
}

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [role, setRole] = useState('admin')
  const [form, setForm] = useState({ identifier: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.identifier.trim()) {
      setError(role === 'admin' ? 'Username tidak boleh kosong.' : 'NIP tidak boleh kosong.')
      triggerShake(); return
    }
    if (form.password.length < 6) {
      setError('Password minimal 6 karakter.')
      triggerShake(); return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 900))

    const cred = DEMO_CREDENTIALS[role]
    const idMatch = role === 'admin'
      ? form.identifier === cred.username
      : form.identifier === cred.nip
    const passMatch = form.password === cred.password

    if (idMatch && passMatch) {
      login(cred, 'demo-token-' + role)
      navigate(role === 'admin' ? '/admin/dashboard' : '/guru/dashboard')
    } else {
      setLoading(false)
      setError('Username/NIP atau password salah.')
      triggerShake()
    }
  }

  const triggerShake = () => {
    setShaking(true)
    setTimeout(() => setShaking(false), 600)
  }

  const features = [
    { icon: <BookOpen size={16} />, label: 'Absensi Digital' },
    { icon: <BarChart3 size={16} />, label: 'Rekap Otomatis' },
    { icon: <FileText size={16} />, label: 'Laporan Mudah' },
  ]

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* ── Left Branding ── */}
      <div
        className="lg:w-1/2 flex flex-col justify-center items-center px-8 py-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg,#0F172A 0%,#1E3A5F 100%)' }}
      >
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center max-w-sm"
        >
          {/* Logo */}
          <motion.div
            className="float-anim w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white font-heading font-bold text-xl shadow-lg"
            style={{ background: 'linear-gradient(135deg,#3B82F6,#1D4ED8)' }}
          >
            SMK
          </motion.div>

          <h1 className="font-heading font-bold text-3xl text-white mb-2">
            Sistem Informasi Absensi
          </h1>
          <p className="text-sm mb-8" style={{ color: '#93C5FD' }}>SMK Angkasa Mojosari</p>

          {/* Features */}
          <div className="flex justify-center gap-4 mb-8">
            {features.map(f => (
              <div key={f.label} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-300">
                  {f.icon}
                </div>
                <span className="text-xs text-slate-400">{f.label}</span>
              </div>
            ))}
          </div>

          <p className="text-sm italic" style={{ color: '#475569' }}>
            "Mencatat kehadiran lebih cerdas, lebih efisien."
          </p>

          {/* Demo credentials hint */}
          <div className="mt-8 text-left bg-white/5 rounded-xl p-4 text-xs text-slate-400 space-y-1">
            <p className="font-semibold text-slate-300 mb-2">Demo Credentials:</p>
            <p>Admin → username: <span className="text-blue-300">admin</span> / pass: <span className="text-blue-300">admin123</span></p>
            <p>Guru → NIP: <span className="text-blue-300">197001000001</span> / pass: <span className="text-blue-300">guru123</span></p>
          </div>
        </motion.div>
      </div>

      {/* ── Right Form ── */}
      <div className="lg:w-1/2 flex items-center justify-center bg-white px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-full max-w-sm"
        >
          <h2 className="font-heading font-bold text-3xl text-slate-900 mb-1">Selamat Datang</h2>
          <p className="text-sm text-slate-500 mb-8">Masuk ke dashboard Anda</p>

          {/* Role switcher */}
          <div className="flex bg-slate-100 rounded-xl p-1 mb-7">
            {['admin', 'guru'].map(r => (
              <button
                key={r}
                onClick={() => { setRole(r); setError(''); setForm({ identifier: '', password: '' }) }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                  role === r
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {r === 'admin' ? 'Admin' : 'Guru'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className={shaking ? 'shake' : ''}>
            {/* Identifier */}
            <div className="mb-4">
              <label htmlFor="identifier" className="block text-sm font-medium text-slate-700 mb-1.5">
                {role === 'admin' ? 'Username' : 'NIP'}
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="identifier"
                  type="text"
                  value={form.identifier}
                  onChange={e => setForm(f => ({ ...f, identifier: e.target.value }))}
                  placeholder={role === 'admin' ? 'Masukkan username' : 'Masukkan NIP'}
                  className="w-full pl-10 pr-4 h-12 border rounded-xl text-sm font-body transition-colors focus:outline-none focus:border-primary"
                  style={{ borderColor: error ? '#EF4444' : '#E2E8F0' }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-2">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  placeholder="Masukkan password"
                  className="w-full pl-10 pr-11 h-12 border rounded-xl text-sm font-body transition-colors focus:outline-none focus:border-primary"
                  style={{ borderColor: error ? '#EF4444' : '#E2E8F0' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  aria-label={showPass ? 'Sembunyikan password' : 'Tampilkan password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-1.5 text-red-500 text-xs mt-2 mb-1"
                >
                  <AlertCircle size={13} /> {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full h-12 mt-5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all"
              style={{
                background: loading ? '#93C5FD' : 'linear-gradient(135deg,#3B82F6,#1D4ED8)',
                boxShadow: loading ? 'none' : '0 4px 16px rgba(59,130,246,.35)',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/>
                    <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Memproses...
                </>
              ) : 'Masuk'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
