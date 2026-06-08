import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Camera } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import Toast from '@/components/ui/Toast'
import { useAuth } from '@/hooks/useAuth'
import { getInitials, stringToColor } from '@/utils/helpers'

function PasswordStrength({ password }) {
  const score = (() => {
    if (!password) return 0
    let s = 0
    if (password.length >= 8) s++
    if (/[A-Z]/.test(password)) s++
    if (/[0-9]/.test(password)) s++
    if (/[^A-Za-z0-9]/.test(password)) s++
    return s
  })()

  const labels = ['', 'Lemah', 'Cukup', 'Kuat', 'Sangat Kuat']
  const colors = ['', 'bg-red-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-400']

  if (!password) return null

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= score ? colors[score] : 'bg-slate-200'}`} />
        ))}
      </div>
      <p className={`text-xs font-medium ${score >= 3 ? 'text-green-600' : score === 2 ? 'text-yellow-600' : 'text-red-500'}`}>
        {labels[score]}
      </p>
    </div>
  )
}

export default function Profile() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profil')

  const [profileForm, setProfileForm] = useState({
    nama: user?.nama || '',
    email: user?.email || 'guru@smkangkasa.sch.id',
    noHp: user?.noHp || '081234567890',
  })

  const [passForm, setPassForm] = useState({ lama: '', baru: '', konfirmasi: '' })
  const [showPass, setShowPass] = useState({ lama: false, baru: false, konfirmasi: false })
  const [passError, setPassError] = useState('')
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })

  const handleSaveProfil = () => {
    setToast({ visible: true, message: 'Profil berhasil diperbarui ✓', type: 'success' })
  }

  const handleSavePass = () => {
    if (passForm.baru.length < 8) {
      setPassError('Password baru minimal 8 karakter.')
      return
    }
    if (passForm.baru !== passForm.konfirmasi) {
      setPassError('Konfirmasi password tidak cocok.')
      return
    }
    setPassError('')
    setPassForm({ lama: '', baru: '', konfirmasi: '' })
    setToast({ visible: true, message: 'Password berhasil diubah ✓', type: 'success' })
  }

  const toggleShow = (field) => setShowPass(s => ({ ...s, [field]: !s[field] }))

  const nip = user?.role === 'guru' ? '197001000001' : user?.username || 'admin'

  return (
    <PageWrapper breadcrumb="Profil Saya">
      <h1 className="font-heading font-bold text-2xl text-slate-900 mb-5">Profil & Pengaturan Akun</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl p-8 text-center"
          style={{ background: 'linear-gradient(145deg,#0F172A,#1E3A5F)' }}
        >
          {/* Avatar */}
          <div className="relative inline-block mb-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto"
              style={{ background: stringToColor(user?.nama || '') }}
            >
              {getInitials(user?.nama || 'U')}
            </div>
            <button
              aria-label="Ubah foto profil"
              className="absolute bottom-0 right-0 w-7 h-7 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white border border-white/20 backdrop-blur-sm transition-colors"
            >
              <Camera size={13} />
            </button>
          </div>

          <h2 className="font-heading font-bold text-lg text-white mb-2">{user?.nama}</h2>
          <span className="inline-block px-3 py-1 bg-blue-500/30 text-blue-200 rounded-full text-xs font-medium mb-5">
            {user?.role === 'admin' ? 'Administrator' : 'Guru'}
          </span>

          <div className="space-y-3 text-left mt-2">
            {[
              { label: user?.role === 'guru' ? 'NIP' : 'Username', val: nip },
              { label: 'Email', val: profileForm.email },
              { label: 'No. HP', val: profileForm.noHp },
            ].map(item => (
              <div key={item.label} className="bg-white/5 rounded-xl px-4 py-2.5">
                <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{item.label}</p>
                <p className="text-sm text-slate-200 font-medium">{item.val}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form Edit */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-card overflow-hidden"
        >
          {/* Tabs */}
          <div className="flex border-b border-slate-100">
            {[
              { key: 'profil', label: 'Informasi Profil' },
              { key: 'password', label: 'Ubah Password' },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 py-4 text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-7">
            {activeTab === 'profil' ? (
              <div className="space-y-5">
                {[
                  { label: 'Nama Lengkap', key: 'nama', placeholder: 'Nama lengkap Anda' },
                  { label: 'Email', key: 'email', placeholder: 'email@smkangkasa.sch.id', type: 'email' },
                  { label: 'Nomor HP', key: 'noHp', placeholder: '08xxxxxxxxxx', type: 'tel' },
                ].map(f => (
                  <div key={f.key}>
                    <label htmlFor={f.key} className="block text-sm font-medium text-slate-700 mb-1.5">{f.label}</label>
                    <input
                      id={f.key}
                      type={f.type || 'text'}
                      value={profileForm[f.key]}
                      onChange={e => setProfileForm(x => ({ ...x, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      className="w-full h-11 border border-slate-200 rounded-xl px-4 text-sm font-body focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                ))}
                <button onClick={handleSaveProfil}
                  className="px-6 h-11 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors">
                  Simpan Perubahan
                </button>
              </div>
            ) : (
              <div className="space-y-5 max-w-md">
                {[
                  { label: 'Password Lama', key: 'lama' },
                  { label: 'Password Baru', key: 'baru' },
                  { label: 'Konfirmasi Password Baru', key: 'konfirmasi' },
                ].map(f => (
                  <div key={f.key}>
                    <label htmlFor={f.key} className="block text-sm font-medium text-slate-700 mb-1.5">{f.label}</label>
                    <div className="relative">
                      <input
                        id={f.key}
                        type={showPass[f.key] ? 'text' : 'password'}
                        value={passForm[f.key]}
                        onChange={e => setPassForm(x => ({ ...x, [f.key]: e.target.value }))}
                        placeholder="••••••••"
                        className="w-full h-11 border border-slate-200 rounded-xl px-4 pr-11 text-sm font-body focus:outline-none focus:border-primary transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => toggleShow(f.key)}
                        aria-label={showPass[f.key] ? 'Sembunyikan password' : 'Tampilkan password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPass[f.key] ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {f.key === 'baru' && <PasswordStrength password={passForm.baru} />}
                  </div>
                ))}

                {passError && (
                  <p className="text-xs text-red-500 font-medium">{passError}</p>
                )}

                <button onClick={handleSavePass}
                  className="px-6 h-11 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors">
                  Ganti Password
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <Toast {...toast} onHide={() => setToast(t => ({ ...t, visible: false }))} />
    </PageWrapper>
  )
}
