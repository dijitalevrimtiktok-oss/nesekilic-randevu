import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const HIZMET_ICONS = {
  'medikal-cilt': '✨',
  'hydrafacial': '💧',
  'lazer-epilasyon': '❄️',
  'bolgesel-incelme': '🌸',
  'dudak-vitamini': '💋',
  'kirpik-lifting': '👁️',
  'sac-vitamini': '💇‍♀️',
  'kalici-makyaj': '🎨',
}

function Admin() {
  const [randevular, setRandevular] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRandevular()
  }, [])

  const fetchRandevular = async () => {
    try {
      const res = await fetch('/api/randevular')
      const data = await res.json()
      setRandevular(data)
    } catch (err) {
      console.error('Randevular alınamadı:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Bu randevuyu silmek istediğinize emin misiniz?')) return
    try {
      const res = await fetch(`/api/randevu/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setRandevular(randevular.filter(r => r.id !== id))
      }
    } catch (err) {
      console.error('Silme hatası:', err)
    }
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <div>
            <h1>📋 Randevu Yönetimi</h1>
            <p style={{ color: 'var(--text-light)', fontSize: 14, marginTop: 4 }}>
              Toplam {randevular.length} randevu
            </p>
          </div>
          <Link to="/" className="admin-back">← Ana Sayfa</Link>
        </div>

        {loading ? (
          <div className="admin-empty">Yükleniyor...</div>
        ) : randevular.length === 0 ? (
          <div className="admin-empty">
            <p style={{ fontSize: 18, marginBottom: 8 }}>Henüz randevu bulunmuyor</p>
            <p style={{ fontSize: 14 }}>İlk randevu geldiğinde burada görünecek.</p>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th>Saat</th>
                  <th>Ad Soyad</th>
                  <th>Telefon</th>
                  <th>Hizmet</th>
                  <th>Not</th>
                  <th>İşlem</th>
                </tr>
              </thead>
              <tbody>
                {randevular.map((r) => (
                  <tr key={r.id}>
                    <td>{r.tarih}</td>
                    <td>{r.saat}</td>
                    <td><strong>{r.ad}</strong></td>
                    <td><a href={`tel:${r.tel}`} style={{ color: 'var(--gold-dark)' }}>{r.tel}</a></td>
                    <td>{HIZMET_ICONS[r.hizmet] || ''} {r.hizmet_adi || r.hizmet}</td>
                    <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.not || '-'}
                    </td>
                    <td>
                      <button className="delete-btn" onClick={() => handleDelete(r.id)}>Sil</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin