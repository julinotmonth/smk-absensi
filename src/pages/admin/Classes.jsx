import { useState } from 'react'
import { Plus, Pencil, Trash2, AlertTriangle } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal from '@/components/ui/Modal'
import Toast from '@/components/ui/Toast'
import { KELAS as initialData, JURUSAN } from '@/utils/mockData'

export default function Classes() {
  const [data, setData] = useState(initialData)
  const [showModal, setShowModal] = useState(false)
  const [showDelete, setShowDelete] = useState(null)
  const [editData, setEditData] = useState(null)
  const [form, setForm] = useState({ nama: '', tingkat: 'X', jurusan: '' })
  const [toast, setToast] = useState({ visible: false, message: '' })

  const openAdd = () => { setEditData(null); setForm({ nama: '', tingkat: 'X', jurusan: '' }); setShowModal(true) }
  const openEdit = (k) => { setEditData(k); setForm({ nama: k.nama, tingkat: k.tingkat, jurusan: k.jurusan }); setShowModal(true) }
  const handleSave = () => {
    if (editData) setData(d => d.map(k => k.id === editData.id ? { ...k, ...form } : k))
    else setData(d => [...d, { id: Date.now(), ...form }])
    setShowModal(false)
    setToast({ visible: true, message: 'Data kelas berhasil disimpan!' })
  }
  const handleDelete = () => {
    setData(d => d.filter(k => k.id !== showDelete.id))
    setShowDelete(null)
    setToast({ visible: true, message: 'Data kelas berhasil dihapus.' })
  }

  return (
    <PageWrapper breadcrumb="Data Kelas">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-900">Manajemen Data Kelas</h1>
          <p className="text-sm text-slate-500 mt-1">Kelola data kelas aktif</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors">
          <Plus size={16} /> Tambah Kelas
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {data.map(k => (
          <div key={k.id} className="bg-white rounded-2xl shadow-card p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary font-heading font-bold text-sm">
                {k.tingkat}
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(k)} className="p-1.5 text-primary hover:bg-blue-50 rounded-lg"><Pencil size={13} /></button>
                <button onClick={() => setShowDelete(k)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg"><Trash2 size={13} /></button>
              </div>
            </div>
            <p className="font-heading font-semibold text-slate-800">{k.nama}</p>
            <p className="text-xs text-slate-500 mt-1">Jurusan: {k.jurusan}</p>
          </div>
        ))}
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editData ? 'Edit Kelas' : 'Tambah Kelas'} maxWidth="max-w-sm">
        <div className="space-y-4">
          <div>
            <label htmlFor="namaKelas" className="block text-sm font-medium text-slate-700 mb-1">Nama Kelas</label>
            <input id="namaKelas" value={form.nama} onChange={e => setForm(x => ({...x,nama:e.target.value}))} placeholder="cth: XI RPL 1"
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label htmlFor="tingkat" className="block text-sm font-medium text-slate-700 mb-1">Tingkat</label>
            <select id="tingkat" value={form.tingkat} onChange={e => setForm(x => ({...x,tingkat:e.target.value}))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              {['X','XI','XII'].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="jurusanKelas" className="block text-sm font-medium text-slate-700 mb-1">Jurusan</label>
            <select id="jurusanKelas" value={form.jurusan} onChange={e => setForm(x => ({...x,jurusan:e.target.value}))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              <option value="">-- Pilih Jurusan --</option>
              {JURUSAN.map(j => <option key={j.id} value={j.kode}>{j.kode}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={handleSave} className="flex-1 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">Simpan</button>
          <button onClick={() => setShowModal(false)} className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold">Batal</button>
        </div>
      </Modal>

      <Modal open={!!showDelete} onClose={() => setShowDelete(null)} title="" maxWidth="max-w-sm">
        <div className="text-center">
          <AlertTriangle size={28} className="text-yellow-500 mx-auto mb-3" />
          <p className="font-semibold text-slate-800 mb-4">Hapus kelas <strong>{showDelete?.nama}</strong>?</p>
          <div className="flex gap-3">
            <button onClick={handleDelete} className="flex-1 h-10 bg-red-500 text-white rounded-lg text-sm font-semibold">Hapus</button>
            <button onClick={() => setShowDelete(null)} className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold">Batal</button>
          </div>
        </div>
      </Modal>

      <Toast {...toast} type="success" onHide={() => setToast(t => ({...t, visible: false}))} />
    </PageWrapper>
  )
}
