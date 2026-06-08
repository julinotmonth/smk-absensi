import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, Pencil, Trash2, AlertTriangle, X } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal from '@/components/ui/Modal'
import Toast from '@/components/ui/Toast'
import { SISWA as initialData, KELAS, JURUSAN } from '@/utils/mockData'
import { getInitials, stringToColor } from '@/utils/helpers'

export default function Students() {
  const [data, setData] = useState(initialData)
  const [search, setSearch] = useState('')
  const [filterKelas, setFilterKelas] = useState('')
  const [filterJurusan, setFilterJurusan] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [showDelete, setShowDelete] = useState(null) // siswa obj
  const [editData, setEditData] = useState(null)
  const [form, setForm] = useState({ nama: '', nis: '', jenisKelamin: 'Laki-laki', kelas: '', jurusan: '', tahunMasuk: 2024 })
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })

  const perPage = 10

  const filtered = data.filter(s =>
    (s.nama.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search)) &&
    (filterKelas ? s.kelas === filterKelas : true) &&
    (filterJurusan ? s.jurusan === filterJurusan : true)
  )
  const totalPages = Math.ceil(filtered.length / perPage)
  const paged = filtered.slice((page - 1) * perPage, page * perPage)

  const openAdd = () => {
    setEditData(null)
    setForm({ nama: '', nis: '', jenisKelamin: 'Laki-laki', kelas: '', jurusan: '', tahunMasuk: 2024 })
    setShowModal(true)
  }

  const openEdit = (s) => {
    setEditData(s)
    setForm({ nama: s.nama, nis: s.nis, jenisKelamin: s.jenisKelamin, kelas: s.kelas, jurusan: s.jurusan, tahunMasuk: s.tahunMasuk })
    setShowModal(true)
  }

  const handleSave = () => {
    if (!form.nama || !form.nis || !form.kelas || !form.jurusan) return
    if (editData) {
      setData(d => d.map(s => s.id === editData.id ? { ...s, ...form } : s))
      setToast({ visible: true, message: 'Data siswa berhasil diperbarui!', type: 'success' })
    } else {
      setData(d => [...d, { id: Date.now(), ...form }])
      setToast({ visible: true, message: 'Siswa baru berhasil ditambahkan!', type: 'success' })
    }
    setShowModal(false)
  }

  const handleDelete = () => {
    setData(d => d.filter(s => s.id !== showDelete.id))
    setShowDelete(null)
    setToast({ visible: true, message: 'Data siswa berhasil dihapus.', type: 'success' })
  }

  const toggleSelect = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])
  const toggleAll = () => setSelected(s => s.length === paged.length ? [] : paged.map(s => s.id))

  const handleBulkDelete = () => {
    setData(d => d.filter(s => !selected.includes(s.id)))
    setSelected([])
    setToast({ visible: true, message: `${selected.length} data berhasil dihapus.`, type: 'success' })
  }

  return (
    <PageWrapper breadcrumb="Data Siswa">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-900">Manajemen Data Siswa</h1>
          <p className="text-sm text-slate-500 mt-1">Kelola seluruh data siswa SMK Angkasa Mojosari</p>
        </div>
        <motion.button whileTap={{ scale: 0.97 }} onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors shadow-sm">
          <Plus size={16} /> Tambah Siswa
        </motion.button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-card p-4 mb-5 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Cari nama atau NIS..."
            className="w-full pl-9 pr-4 h-10 border border-slate-200 rounded-lg text-sm font-body focus:outline-none focus:border-primary" />
        </div>
        <select value={filterKelas} onChange={e => { setFilterKelas(e.target.value); setPage(1) }}
          className="h-10 border border-slate-200 rounded-lg px-3 text-sm text-slate-600 font-body focus:outline-none focus:border-primary">
          <option value="">Semua Kelas</option>
          {KELAS.map(k => <option key={k.id} value={k.nama}>{k.nama}</option>)}
        </select>
        <select value={filterJurusan} onChange={e => { setFilterJurusan(e.target.value); setPage(1) }}
          className="h-10 border border-slate-200 rounded-lg px-3 text-sm text-slate-600 font-body focus:outline-none focus:border-primary">
          <option value="">Semua Jurusan</option>
          {JURUSAN.map(j => <option key={j.id} value={j.kode}>{j.kode}</option>)}
        </select>
        {(search || filterKelas || filterJurusan) && (
          <button onClick={() => { setSearch(''); setFilterKelas(''); setFilterJurusan(''); setPage(1) }}
            className="flex items-center gap-1 px-3 h-10 border border-slate-200 rounded-lg text-sm text-slate-500 hover:bg-slate-50">
            <X size={13} /> Reset
          </button>
        )}
      </div>

      {/* Bulk action bar */}
      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4 flex items-center justify-between">
            <span className="text-sm text-red-600 font-medium">{selected.length} siswa dipilih</span>
            <button onClick={handleBulkDelete}
              className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors">
              Hapus Terpilih
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="text-left text-slate-500 text-xs bg-slate-50">
                <th scope="col" className="px-4 py-3 w-10">
                  <input type="checkbox" checked={selected.length === paged.length && paged.length > 0}
                    onChange={toggleAll} className="rounded" />
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">No</th>
                <th scope="col" className="px-4 py-3 font-semibold">Nama Siswa</th>
                <th scope="col" className="px-4 py-3 font-semibold">NIS</th>
                <th scope="col" className="px-4 py-3 font-semibold">Kelas</th>
                <th scope="col" className="px-4 py-3 font-semibold">Jurusan</th>
                <th scope="col" className="px-4 py-3 font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((s, i) => (
                <tr key={s.id} className="hover:bg-slate-50 border-t border-slate-100">
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={selected.includes(s.id)} onChange={() => toggleSelect(s.id)} className="rounded" />
                  </td>
                  <td className="px-4 py-3 text-slate-500">{(page - 1) * perPage + i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
                        style={{ background: stringToColor(s.nama) }}>
                        {getInitials(s.nama)}
                      </div>
                      <span className="font-medium text-slate-800">{s.nama}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{s.nis}</td>
                  <td className="px-4 py-3 text-slate-700">{s.kelas}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs">{s.jurusan}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button title="Edit" onClick={() => openEdit(s)} className="p-1.5 text-primary hover:bg-blue-50 rounded-lg transition-colors">
                        <Pencil size={14} />
                      </button>
                      <button title="Hapus" onClick={() => setShowDelete(s)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paged.length === 0 && (
                <tr><td colSpan={7} className="py-16 text-center text-slate-400">Tidak ada data ditemukan.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 text-sm text-slate-500">
          <span>Menampilkan {Math.min((page - 1) * perPage + 1, filtered.length)}–{Math.min(page * perPage, filtered.length)} dari {filtered.length} siswa</span>
          <div className="flex items-center gap-1">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">‹</button>
            {[...Array(Math.min(totalPages, 5))].map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded-lg border transition-colors ${page === i + 1 ? 'bg-primary text-white border-primary' : 'border-slate-200 hover:bg-slate-50'}`}>
                {i + 1}
              </button>
            ))}
            <button disabled={page === totalPages || totalPages === 0} onClick={() => setPage(p => p + 1)} className="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">›</button>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editData ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}>
        <div className="space-y-4">
          {[
            { label: 'Nama Lengkap', key: 'nama', type: 'text', placeholder: 'Nama lengkap siswa' },
            { label: 'NIS', key: 'nis', type: 'text', placeholder: 'Nomor Induk Siswa' },
            { label: 'Tahun Masuk', key: 'tahunMasuk', type: 'number', placeholder: '2024' },
          ].map(f => (
            <div key={f.key}>
              <label htmlFor={f.key} className="block text-sm font-medium text-slate-700 mb-1">{f.label}</label>
              <input id={f.key} type={f.type} value={form[f.key]}
                onChange={e => setForm(x => ({ ...x, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
                className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
            </div>
          ))}
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">Jenis Kelamin</p>
            <div className="flex gap-4">
              {['Laki-laki', 'Perempuan'].map(g => (
                <label key={g} className="flex items-center gap-2 cursor-pointer text-sm text-slate-700">
                  <input type="radio" name="gender" value={g} checked={form.jenisKelamin === g}
                    onChange={() => setForm(x => ({ ...x, jenisKelamin: g }))} /> {g}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="kelas" className="block text-sm font-medium text-slate-700 mb-1">Kelas</label>
            <select id="kelas" value={form.kelas} onChange={e => setForm(x => ({ ...x, kelas: e.target.value }))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              <option value="">-- Pilih Kelas --</option>
              {KELAS.map(k => <option key={k.id} value={k.nama}>{k.nama}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="jurusan" className="block text-sm font-medium text-slate-700 mb-1">Jurusan</label>
            <select id="jurusan" value={form.jurusan} onChange={e => setForm(x => ({ ...x, jurusan: e.target.value }))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              <option value="">-- Pilih Jurusan --</option>
              {JURUSAN.map(j => <option key={j.id} value={j.kode}>{j.kode} — {j.nama}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={handleSave}
            className="flex-1 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">
            Simpan
          </button>
          <button onClick={() => setShowModal(false)}
            className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">
            Batal
          </button>
        </div>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal open={!!showDelete} onClose={() => setShowDelete(null)} title="" maxWidth="max-w-sm">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={24} className="text-yellow-500" />
          </div>
          <p className="font-semibold text-slate-800 mb-1">Hapus Data Siswa?</p>
          <p className="text-sm text-slate-500 mb-6">Yakin ingin menghapus <strong>{showDelete?.nama}</strong>? Tindakan ini tidak dapat dibatalkan.</p>
          <div className="flex gap-3">
            <button onClick={handleDelete} className="flex-1 h-10 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors">Hapus</button>
            <button onClick={() => setShowDelete(null)} className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">Batal</button>
          </div>
        </div>
      </Modal>

      <Toast {...toast} onHide={() => setToast(t => ({ ...t, visible: false }))} />
    </PageWrapper>
  )
}
