import { useState } from 'react'
import { Download, Search } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { REKAP_ABSENSI, KELAS, JURUSAN, MATA_PELAJARAN, SISWA } from '@/utils/mockData'
import { getStatusColor } from '@/utils/helpers'

const chartData = [
  { minggu: 'M1', hadir: 88, alpha: 5 },
  { minggu: 'M2', hadir: 82, alpha: 8 },
  { minggu: 'M3', hadir: 91, alpha: 3 },
  { minggu: 'M4', hadir: 85, alpha: 6 },
  { minggu: 'M5', hadir: 78, alpha: 10 },
  { minggu: 'M6', hadir: 93, alpha: 2 },
  { minggu: 'M7', hadir: 87, alpha: 4 },
  { minggu: 'M8', hadir: 90, alpha: 3 },
]

export default function Reports() {
  const [filters, setFilters] = useState({ dari: '', sampai: '', kelas: '', jurusan: '', mapel: '' })
  const [applied, setApplied] = useState(false)
  const [showDetail, setShowDetail] = useState(null)

  const data = applied ? REKAP_ABSENSI : REKAP_ABSENSI.slice(0, 10)

  const summary = {
    totalPertemuan: data.length,
    rataHadir: Math.round(data.reduce((a, b) => a + b.persen, 0) / (data.length || 1)),
    siswaAlpha: 'Budi Santoso (5)',
    kelasTerbaik: 'XI RPL 1 (94%)',
  }

  return (
    <PageWrapper breadcrumb="Laporan Absensi">
      <h1 className="font-heading font-bold text-2xl text-slate-900 mb-1">Laporan Rekap Absensi</h1>
      <p className="text-sm text-slate-500 mb-5">Lihat dan ekspor data rekap kehadiran siswa</p>

      {/* Filter Panel */}
      <div className="bg-slate-50 rounded-2xl p-5 mb-5 border border-slate-200">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-3">
          {[
            { label: 'Dari Tanggal', key: 'dari', type: 'date' },
            { label: 'Sampai Tanggal', key: 'sampai', type: 'date' },
          ].map(f => (
            <div key={f.key}>
              <label htmlFor={f.key} className="block text-xs font-medium text-slate-600 mb-1">{f.label}</label>
              <input id={f.key} type={f.type} value={filters[f.key]}
                onChange={e => setFilters(x => ({ ...x, [f.key]: e.target.value }))}
                className="w-full h-9 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary bg-white" />
            </div>
          ))}
          {[
            { label: 'Kelas', key: 'kelas', opts: KELAS.map(k => k.nama) },
            { label: 'Jurusan', key: 'jurusan', opts: JURUSAN.map(j => j.kode) },
            { label: 'Mata Pelajaran', key: 'mapel', opts: MATA_PELAJARAN },
          ].map(f => (
            <div key={f.key}>
              <label htmlFor={f.key} className="block text-xs font-medium text-slate-600 mb-1">{f.label}</label>
              <select id={f.key} value={filters[f.key]}
                onChange={e => setFilters(x => ({ ...x, [f.key]: e.target.value }))}
                className="w-full h-9 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary bg-white">
                <option value="">Semua</option>
                {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => setApplied(true)}
            className="flex items-center gap-2 px-4 h-9 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">
            <Search size={14} /> Tampilkan
          </button>
          <button className="flex items-center gap-2 px-4 h-9 bg-green-500 text-white rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors">
            <Download size={14} /> Export Excel
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {[
          { label: 'Total Pertemuan', val: summary.totalPertemuan, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Rata-rata Kehadiran', val: summary.rataHadir + '%', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Siswa Alpha Terbanyak', val: summary.siswaAlpha, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Kehadiran Tertinggi', val: summary.kelasTerbaik, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map(c => (
          <div key={c.label} className={`${c.bg} rounded-xl p-4`}>
            <p className="text-xs text-slate-500 mb-1">{c.label}</p>
            <p className={`font-heading font-bold text-lg ${c.color}`}>{c.val}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="text-left text-slate-500 text-xs bg-slate-50">
                {['Tanggal','Kelas','Mata Pelajaran','Guru','Hadir','Izin','Sakit','Alpha','% Hadir','Aksi'].map(h => (
                  <th scope="col" key={h} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map(r => (
                <tr key={r.id} className="hover:bg-slate-50 border-t border-slate-100">
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{r.tanggal}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{r.kelas}</td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{r.mapel}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{r.guru.split(',')[0]}</td>
                  <td className="px-4 py-3 text-green-600 font-medium">{r.hadir}</td>
                  <td className="px-4 py-3 text-blue-600">{r.izin}</td>
                  <td className="px-4 py-3 text-amber-600">{r.sakit}</td>
                  <td className="px-4 py-3 text-red-600">{r.alpha}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(r.persen)}`}>
                      {r.persen}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => setShowDetail(r)}
                      className="px-3 py-1 bg-blue-50 text-primary text-xs font-medium rounded-lg hover:bg-blue-100 transition-colors">
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl shadow-card p-6">
        <h2 className="font-heading font-semibold text-slate-800 mb-4">Tren Kehadiran per Minggu (%)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="minggu" tick={{ fontSize: 12, fill: '#64748B' }} />
            <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="hadir" stroke="#22C55E" strokeWidth={2} dot={{ r: 4 }} name="Kehadiran" />
            <Line type="monotone" dataKey="alpha" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} name="Alpha" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Detail Modal */}
      <Modal open={!!showDetail} onClose={() => setShowDetail(null)} title={`Detail — ${showDetail?.kelas} · ${showDetail?.mapel}`} maxWidth="max-w-xl">
        <p className="text-sm text-slate-500 mb-4">{showDetail?.tanggal} · Guru: {showDetail?.guru?.split(',')[0]}</p>
        <div className="overflow-y-auto max-h-64">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="text-left text-slate-500 text-xs bg-slate-50">
                <th scope="col" className="px-3 py-2">Nama</th>
                <th scope="col" className="px-3 py-2">NIS</th>
                <th scope="col" className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {SISWA.slice(0, 8).map(s => {
                const statuses = ['H','H','H','I','H','S','H','A']
                const st = statuses[s.id % 8]
                const variantMap = { H: 'green', I: 'blue', S: 'yellow', A: 'red' }
                return (
                  <tr key={s.id} className="border-t border-slate-100">
                    <td className="px-3 py-2 font-medium text-slate-800">{s.nama}</td>
                    <td className="px-3 py-2 text-slate-500 text-xs">{s.nis}</td>
                    <td className="px-3 py-2"><Badge variant={variantMap[st]}>{st === 'H' ? 'Hadir' : st === 'I' ? 'Izin' : st === 'S' ? 'Sakit' : 'Alpha'}</Badge></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Modal>
    </PageWrapper>
  )
}
