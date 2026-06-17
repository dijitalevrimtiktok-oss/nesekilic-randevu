import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { v4 as uuidv4 } from 'uuid'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3001
const DATA_FILE = path.join(__dirname, 'randevular.json')

// Middleware
app.use(cors())
app.use(express.json())

// Ensure data file exists
function initDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8')
  }
}

function readRandevular() {
  initDataFile()
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

function writeRandevular(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8')
}

const HIZMET_ADLARI = {
  'medikal-cilt': 'Medikal Cilt Bakımı',
  'hydrafacial': 'Hydrafacial',
  'lazer-epilasyon': 'Buz Lazer Epilasyon',
  'bolgesel-incelme': 'Bölgesel İncelme',
  'dudak-vitamini': 'Dudak Vitamini',
  'kirpik-lifting': 'Kirpik Lifting',
  'sac-vitamini': 'Saç Vitamini',
  'kalici-makyaj': 'Kalıcı Makyaj',
}

// POST /api/randevu - Yeni randevu kaydet
app.post('/api/randevu', (req, res) => {
  const { ad, tel, hizmet, tarih, saat, not } = req.body

  if (!ad || !tel || !hizmet || !tarih || !saat) {
    return res.status(400).json({ error: 'Eksik bilgi: ad, tel, hizmet, tarih ve saat zorunludur.' })
  }

  const randevu = {
    id: uuidv4(),
    ad: ad.trim(),
    tel: tel.trim(),
    hizmet,
    hizmet_adi: HIZMET_ADLARI[hizmet] || hizmet,
    tarih,
    saat,
    not: (not || '').trim(),
    olusturma: new Date().toISOString(),
  }

  const randevular = readRandevular()
  randevular.push(randevu)
  writeRandevular(randevular)

  res.status(201).json({ success: true, randevu })
})

// GET /api/randevular - Tüm randevuları listele
app.get('/api/randevular', (req, res) => {
  const randevular = readRandevular()
  // Sort by creation date descending (newest first)
  randevular.sort((a, b) => new Date(b.olusturma) - new Date(a.olusturma))
  res.json(randevular)
})

// DELETE /api/randevu/:id - Randevu sil
app.delete('/api/randevu/:id', (req, res) => {
  const { id } = req.params
  let randevular = readRandevular()
  const index = randevular.findIndex(r => r.id === id)

  if (index === -1) {
    return res.status(404).json({ error: 'Randevu bulunamadı.' })
  }

  randevular.splice(index, 1)
  writeRandevular(randevular)

  res.json({ success: true })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Backend server running on http://0.0.0.0:${PORT}`)
  initDataFile()
})