import { useState } from 'react'
import { Download, Search, ClipboardX } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import { KELAS, MATA_PELAJARAN } from '@/utils/mockData'
import { getStatusColor } from '@/utils/helpers'
import useAbsensiStore from '@/store/absensiStore'

export default function GuruReports() {
  const records = useAbsensiStore(s => s.records)
  const [filters, setFilters] = useState({ dari: '', sampai: '', kelas: '', mapel: '' })
  const [applied, setApplied] = useState(false)
  const [showDetail, setShowDetail] = useState(null)

  // Filter data dari store berdasarkan filter panel
  const filteredRecords = records.filter(r => {
    if (filters.kelas && r.kelas !== filters.kelas) return false
    if (filters.mapel && r.mapel !== filters.mapel) return false
    return true
  })

  // Data untuk chart — hitung per record
  const chartData = filteredRecords.slice(0, 8).reverse().map((r, i) => ({
    minggu: `P${i + 1}`,
    hadir: r.persen,
    alpha: Math.round((r.alpha / (r.hadir + r.izin + r.sakit + r.alpha || 1)) * 100),
    label: `${r.kelas} · ${r.mapel}`,
  }))

  const displayData = applied ? filteredRecords : records

  const isEmpty = displayData.length === 0

  return (
    <PageWrapper breadcrumb="Rekap Absensi">
      <h1 className="font-heading font-bold text-2xl text-slate-900 mb-1">Rekap Absensi Saya</h1>
      <p className="text-sm text-slate-500 mb-5">Data absensi yang telah Anda input</p>

      {/* Filter */}
      <div className="bg-slate-50 rounded-2xl p-4 mb-5 border border-slate-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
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
          <div>
            <label htmlFor="kelasRekap" className="block text-xs font-medium text-slate-600 mb-1">Kelas</label>
            <select id="kelasRekap" value={filters.kelas}
              onChange={e => setFilters(x => ({ ...x, kelas: e.target.value }))}
              className="w-full h-9 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary bg-white">
              <option value="">Semua</option>
              {KELAS.map(k => <option key={k.id} value={k.nama}>{k.nama}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="mapelRekap" className="block text-xs font-medium text-slate-600 mb-1">Mata Pelajaran</label>
            <select id="mapelRekap" value={filters.mapel}
              onChange={e => setFilters(x => ({ ...x, mapel: e.target.value }))}
              className="w-full h-9 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary bg-white">
              <option value="">Semua</option>
              {MATA_PELAJARAN.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setApplied(true)}
            className="flex items-center gap-2 px-4 h-9 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">
            <Search size={14} /> Tampilkan
          </button>
          <button onClick={() => { setFilters({ dari: '', sampai: '', kelas: '', mapel: '' }); setApplied(false) }}
            className="px-4 h-9 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors">
            Reset
          </button>
          <button className="flex items-center gap-2 px-4 h-9 bg-green-500 text-white rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors ml-auto">
            <Download size={14} /> Export Excel
          </button>
        </div>
      </div>

      {/* Empty state — belum ada data */}
      {isEmpty ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-card py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ClipboardX size={28} className="text-slate-400" />
          </div>
          <p className="font-heading font-semibold text-slate-600 mb-1">Belum Ada Data Absensi</p>
          <p className="text-sm text-slate-400">
            Silakan input absensi terlebih dahulu melalui menu <strong>Input Absensi</strong>.
          </p>
        </motion.div>
      ) : (
        <>
          {/* Summary mini cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
            {[
              { label: 'Total Pertemuan', val: displayData.length, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Total Hadir', val: displayData.reduce((a, r) => a + r.hadir, 0), color: 'text-green-600', bg: 'bg-green-50' },
              { label: 'Total Alpha', val: displayData.reduce((a, r) => a + r.alpha, 0), color: 'text-red-600', bg: 'bg-red-50' },
              {
                label: 'Rata-rata Kehadiran',
                val: Math.round(displayData.reduce((a, r) => a + r.persen, 0) / displayData.length) + '%',
                color: 'text-purple-600',
                bg: 'bg-purple-50'
              },
            ].map(c => (
              <div key={c.label} className={`${c.bg} rounded-xl p-4`}>
                <p className="text-xs text-slate-500 mb-1">{c.label}</p>
                <p className={`font-heading font-bold text-xl ${c.color}`}>{c.val}</p>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-card overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-body">
                <thead>
                  <tr className="text-left text-slate-500 text-xs bg-slate-50">
                    {['Tanggal','Kelas','Mata Pelajaran','Hadir','Izin','Sakit','Alpha','% Hadir','Detail'].map(h => (
                      <th scope="col" key={h} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {displayData.map((r, i) => (
                      <motion.tr key={r.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="hover:bg-slate-50 border-t border-slate-100"
                      >
                        <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{r.tanggal}</td>
                        <td className="px-4 py-3 font-medium text-slate-800">{r.kelas}</td>
                        <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{r.mapel}</td>
                        <td className="px-4 py-3 text-green-600 font-semibold">{r.hadir}</td>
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
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>

          {/* Chart */}
          {chartData.length > 1 && (
            <div className="bg-white rounded-2xl shadow-card p-6">
              <h2 className="font-heading font-semibold text-slate-800 mb-4">Tren Kehadiran per Pertemuan (%)</h2>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="minggu" tick={{ fontSize: 12, fill: '#64748B' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                  <Tooltip formatter={(value, name) => [`${value}%`, name]} />
                  <Legend />
                  <Line type="monotone" dataKey="hadir" stroke="#22C55E" strokeWidth={2} dot={{ r: 4 }} name="% Kehadiran" />
                  <Line type="monotone" dataKey="alpha" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} name="% Alpha" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </>
      )}

      {/* Detail Modal */}
      <Modal
        open={!!showDetail}
        onClose={() => setShowDetail(null)}
        title={`Detail — ${showDetail?.kelas} · ${showDetail?.mapel}`}
        maxWidth="max-w-xl"
      >
        <p className="text-sm text-slate-500 mb-1">{showDetail?.tanggal}</p>
        <div className="flex gap-3 mb-4">
          {[
            { label: 'Hadir', val: showDetail?.hadir, variant: 'green' },
            { label: 'Izin',  val: showDetail?.izin,  variant: 'blue' },
            { label: 'Sakit', val: showDetail?.sakit, variant: 'yellow' },
            { label: 'Alpha', val: showDetail?.alpha, variant: 'red' },
          ].map(x => (
            <Badge key={x.label} variant={x.variant}>{x.label}: {x.val}</Badge>
          ))}
        </div>

        <div className="overflow-y-auto max-h-72 border border-slate-100 rounded-xl">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="text-left text-slate-500 text-xs bg-slate-50 sticky top-0">
                <th scope="col" className="px-3 py-2 font-semibold">Nama</th>
                <th scope="col" className="px-3 py-2 font-semibold">NIS</th>
                <th scope="col" className="px-3 py-2 font-semibold">Status</th>
                <th scope="col" className="px-3 py-2 font-semibold">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {(showDetail?.siswaList || []).map(s => {
                const variantMap = { H: 'green', I: 'blue', S: 'yellow', A: 'red' }
                const labelMap = { H: 'Hadir', I: 'Izin', S: 'Sakit', A: 'Alpha' }
                return (
                  <tr key={s.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-3 py-2 font-medium text-slate-800">{s.nama}</td>
                    <td className="px-3 py-2 text-slate-500 text-xs font-mono">{s.nis}</td>
                    <td className="px-3 py-2">
                      {s.status
                        ? <Badge variant={variantMap[s.status]}>{labelMap[s.status]}</Badge>
                        : <span className="text-slate-300 text-xs">—</span>
                      }
                    </td>
                    <td className="px-3 py-2 text-slate-500 text-xs">{s.keterangan || '—'}</td>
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