import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ClipboardCheck, Users, BookOpen } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import { useAuth } from '@/hooks/useAuth'
import { JADWAL_GURU, REKAP_ABSENSI } from '@/utils/mockData'
import { formatDate, HARI_INI } from '@/utils/helpers'

export default function GuruDashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const jadwalHariIni = JADWAL_GURU.filter(j => j.hari === HARI_INI || j.hari === 'Senin')

  const mini = [
    { icon: <Users size={18} />, label: 'Total Siswa Diajar', val: '64', color: 'bg-blue-50 text-blue-600' },
    { icon: <ClipboardCheck size={18} />, label: 'Absensi Bulan Ini', val: '12', color: 'bg-green-50 text-green-600' },
    { icon: <BookOpen size={18} />, label: 'Rata-rata Kehadiran', val: '87%', color: 'bg-purple-50 text-purple-600' },
  ]

  return (
    <PageWrapper breadcrumb="Dashboard">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="rounded-2xl p-7 mb-5 flex items-center justify-between"
        style={{ background: 'linear-gradient(135deg,#EFF6FF,#DBEAFE)' }}
      >
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-900 mb-1">
            Selamat datang, {user?.nama?.split(',')[0]} 👋
          </h1>
          <p className="text-sm text-slate-500">{formatDate()}</p>
        </div>
        <div className="hidden md:flex w-16 h-16 rounded-2xl bg-blue-100 items-center justify-center text-4xl">
          🎓
        </div>
      </motion.div>

      {/* Mini Stats */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        {mini.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl shadow-card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${m.color} flex items-center justify-center flex-shrink-0`}>{m.icon}</div>
            <div>
              <p className="font-heading font-bold text-xl text-slate-800">{m.val}</p>
              <p className="text-xs text-slate-500">{m.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Jadwal Hari Ini */}
        <div className="lg:col-span-2">
          <h2 className="font-heading font-semibold text-slate-800 mb-3">Jadwal Mengajar Hari Ini</h2>
          <div className="space-y-3">
            {jadwalHariIni.length === 0 && (
              <div className="bg-white rounded-xl p-8 text-center text-slate-400 shadow-card">Tidak ada jadwal hari ini.</div>
            )}
            {jadwalHariIni.map(j => (
              <motion.div key={j.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-card p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className={`w-1 self-stretch rounded-full ${j.sudahAbsen ? 'bg-green-400' : 'bg-yellow-400'}`} />
                <div className="flex-1">
                  <p className="font-medium text-slate-800">{j.mapel}</p>
                  <p className="text-sm text-slate-500 mt-0.5">{j.kelas} · {j.jam}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${j.sudahAbsen ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
                    {j.sudahAbsen ? 'Sudah Diisi' : 'Belum Absen'}
                  </span>
                  <button
                    onClick={() => navigate('/guru/absensi')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${j.sudahAbsen ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-primary text-white hover:bg-primary-dark'}`}>
                    {j.sudahAbsen ? 'Lihat Detail' : 'Input Absensi'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Rekap Terbaru */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-heading font-semibold text-slate-800">Rekap Terbaru</h2>
            <button onClick={() => navigate('/guru/laporan')} className="text-xs text-primary hover:underline">Lihat Semua →</button>
          </div>
          <div className="bg-white rounded-2xl shadow-card overflow-hidden">
            {REKAP_ABSENSI.slice(0, 5).map(r => (
              <div key={r.id} className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-800">{r.kelas}</p>
                  <p className="text-xs text-slate-500">{r.tanggal}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-xs text-green-600 font-medium">H: {r.hadir}</p>
                  <p className="text-xs text-red-500">A: {r.alpha}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
