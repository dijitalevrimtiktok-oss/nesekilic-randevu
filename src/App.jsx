import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Admin from './pages/Admin'
import Sekreter from './components/Sekreter'

const HIZMETLER = [
  { id: 'medikal-cilt', name: 'Medikal Cilt Bakımı', icon: '✨', desc: 'Profesyonel cilt bakımı' },
  { id: 'hydrafacial', name: 'Hydrafacial', icon: '💧', desc: 'İleri teknoloji cilt yenileme' },
  { id: 'lazer-epilasyon', name: 'Buz Lazer Epilasyon', icon: '❄️', desc: 'Acısız lazer epilasyon' },
  { id: 'bolgesel-incelme', name: 'Bölgesel İncelme', icon: '🌸', desc: 'Vücut şekillendirme' },
  { id: 'dudak-vitamini', name: 'Dudak Vitamini', icon: '💋', desc: 'Dudak bakım ve dolgunlaştırma' },
  { id: 'kirpik-lifting', name: 'Kirpik Lifting', icon: '👁️', desc: 'Doğal kirpik kaldırma' },
  { id: 'sac-vitamini', name: 'Saç Vitamini', icon: '💇‍♀️', desc: 'Saç besleme ve onarım' },
  { id: 'kalici-makyaj', name: 'Kalıcı Makyaj', icon: '🎨', desc: 'Kalıcı kaş, dudak, eyeliner' },
]

const CALISMA_SAATLERI = []
for (let h = 9; h <= 19; h++) {
  CALISMA_SAATLERI.push(`${h.toString().padStart(2, '0')}:00`)
  CALISMA_SAATLERI.push(`${h.toString().padStart(2, '0')}:30`)
}

function App() {
  const location = useLocation()
  const isAdmin = location.pathname === '/admin'

  if (isAdmin) {
    return <Admin />
  }

  return (
    <div className="app">
      <Sekreter />
      <Header />
      <Hero />
      <ServicesSection />
      <AppointmentForm />
      <ContactSection />
      <Footer />
    </div>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="header-left">
          <h1 className="logo">Neşe Kılıç</h1>
          <span className="logo-sub">Güzellik Salonu</span>
        </div>
        <div className="header-right">
          <div className="rating-badge">
            <span className="stars">★★★★★</span>
            <span className="rating-text">4.9 <small>(135 yorum)</small></span>
          </div>
          <a href="tel:+905403585841" className="phone-btn">📞 0540 358 58 41</a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="hero-badge">Derince'nin En Yüksek Puanlı Salonu</span>
          <h2 className="hero-title">Güzelliğinize<br />Profesyonel Dokunuş</h2>
          <p className="hero-desc">
            Medikal cilt bakımından kalıcı makyaja, lazer epilasyondan bölgesel incelmeye kadar 
            tüm güzellik ihtiyaçlarınız için yanınızdayız.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">4.9</span>
              <span className="stat-label">Puan</span>
            </div>
            <div className="stat">
              <span className="stat-number">135+</span>
              <span className="stat-label">Yorum</span>
            </div>
            <div className="stat">
              <span className="stat-number">8+</span>
              <span className="stat-label">Hizmet</span>
            </div>
          </div>
          <a href="#randevu" className="btn-primary hero-cta">Hemen Randevu Al</a>
        </div>
        <div className="hero-visual">
          <div className="hero-circle">
            <span className="hero-emoji">💫</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section className="services" id="hizmetler">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Hizmetlerimiz</span>
          <h2 className="section-title">Uzmanlık Alanlarımız</h2>
          <p className="section-desc">Size özel çözümlerle güzelliğinizi ortaya çıkarıyoruz</p>
        </div>
        <div className="services-grid">
          {HIZMETLER.map((h) => (
            <div key={h.id} className="service-card">
              <div className="service-icon">{h.icon}</div>
              <h3 className="service-name">{h.name}</h3>
              <p className="service-desc">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AppointmentForm() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    hizmet: '',
    tarih: '',
    saat: '',
    ad: '',
    tel: '',
    not: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  // Set min date to today
  const today = new Date().toISOString().split('T')[0]

  const handleSelect = (hizmet) => {
    setForm({ ...form, hizmet })
    setStep(2)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.ad || !form.tel || !form.tarih || !form.saat || !form.hizmet) {
      setError('Lütfen tüm alanları doldurun.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/randevu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Randevu alınamadı')
      setSuccess(true)
      setStep(3)
    } catch (err) {
      setError('Bir hata oluştu. Lütfen telefonla randevu alın.')
    } finally {
      setSubmitting(false)
    }
  }

  const selectedService = HIZMETLER.find(h => h.id === form.hizmet)

  if (success) {
    return (
      <section className="appointment" id="randevu">
        <div className="container">
          <div className="form-card success-card">
            <div className="success-icon">✓</div>
            <h2>Randevu Talebiniz Alındı!</h2>
            <p>En kısa sürede sizi arayarak randevunuzu onaylayacağız.</p>
            <div className="success-details">
              <p><strong>Hizmet:</strong> {selectedService?.name}</p>
              <p><strong>Tarih:</strong> {form.tarih}</p>
              <p><strong>Saat:</strong> {form.saat}</p>
              <p><strong>Ad:</strong> {form.ad}</p>
              <p><strong>Tel:</strong> {form.tel}</p>
            </div>
            <button className="btn-primary" onClick={() => { setStep(1); setSuccess(false); setForm({ hizmet: '', tarih: '', saat: '', ad: '', tel: '', not: '' }) }}>
              Yeni Randevu
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="appointment" id="randevu">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Randevu</span>
          <h2 className="section-title">Online Randevu Alın</h2>
          <p className="section-desc">Size uygun hizmeti seçin, tarih belirleyin, biz sizi arayalım</p>
        </div>
        <div className="form-card">
          {/* Step indicators */}
          <div className="step-indicators">
            <div className={`step-dot ${step >= 1 ? 'active' : ''}`}>1</div>
            <div className="step-line" />
            <div className={`step-dot ${step >= 2 ? 'active' : ''}`}>2</div>
            <div className="step-line" />
            <div className={`step-dot ${step >= 3 ? 'active' : ''}`}>3</div>
          </div>

          {error && <div className="form-error">{error}</div>}

          {step === 1 && (
            <div className="step-content">
              <h3 className="step-title">Hizmet Seçin</h3>
              <div className="service-select-grid">
                {HIZMETLER.map((h) => (
                  <button
                    key={h.id}
                    className={`service-select-card ${form.hizmet === h.id ? 'selected' : ''}`}
                    onClick={() => handleSelect(h.id)}
                  >
                    <span className="service-select-icon">{h.icon}</span>
                    <span className="service-select-name">{h.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="step-content">
              <h3 className="step-title">Bilgilerinizi Girin</h3>
              {selectedService && (
                <div className="selected-service-badge">
                  Seçilen: {selectedService.icon} {selectedService.name}
                  <button type="button" className="change-service" onClick={() => setStep(1)}>Değiştir</button>
                </div>
              )}
              <div className="form-row">
                <div className="form-group">
                  <label>Adınız Soyadınız</label>
                  <input type="text" name="ad" value={form.ad} onChange={handleChange} placeholder="Adınız Soyadınız" required />
                </div>
                <div className="form-group">
                  <label>Telefon Numaranız</label>
                  <input type="tel" name="tel" value={form.tel} onChange={handleChange} placeholder="05XX XXX XX XX" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Tercih Ettiğiniz Tarih</label>
                  <input type="date" name="tarih" value={form.tarih} onChange={handleChange} min={today} required />
                </div>
                <div className="form-group">
                  <label>Tercih Ettiğiniz Saat</label>
                  <select name="saat" value={form.saat} onChange={handleChange} required>
                    <option value="">Saat seçin</option>
                    {CALISMA_SAATLERI.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Eklemek İstedikleriniz</label>
                <textarea name="not" value={form.not} onChange={handleChange} rows="3" placeholder="Varsa eklemek istedikleriniz..." />
              </div>
              <div className="form-actions">
                <button type="button" className="btn-outline" onClick={() => setStep(1)}>← Geri</button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? 'Gönderiliyor...' : 'Randevu Talep Et →'}
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="step-content success-placeholder">
              <div className="success-icon">✓</div>
              <h3>Randevu Talebiniz Alındı!</h3>
              <p>En kısa sürede sizi arayarak randevunuzu onaylayacağız.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact" id="iletisim">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">İletişim</span>
          <h2 className="section-title">Bize Ulaşın</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Adres</h3>
            <p>Çenedağ, Talgır Sk. No:3 Kat:2<br />41900 Derince/Kocaeli</p>
            <a href="https://www.google.com/maps/search/Neşe+Kılıç+Güzellik+Salonu+Derince" target="_blank" rel="noopener noreferrer" className="contact-link">
              Google Maps'te Gör →
            </a>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h3>Telefon</h3>
            <p><a href="tel:+905403585841" className="phone-link">0540 358 58 41</a></p>
            <p className="contact-note">Randevu ve bilgi için arayın</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📷</div>
            <h3>Instagram</h3>
            <p>@nesekilic_guzellik</p>
            <a href="https://instagram.com/nesekilic_guzellik" target="_blank" rel="noopener noreferrer" className="contact-link">
              Takip Et →
            </a>
          </div>
        </div>
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.0!2d29.815!3d40.765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzU0LjAiTiAyOcKwNDgnNTQuMCJF!5e0!3m2!1str!2str!4v1"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: 16 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Neşe Kılıç Güzellik Salonu Konumu"
          />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <h3>Neşe Kılıç Güzellik Salonu</h3>
          <p>Derince, Kocaeli</p>
        </div>
        <div className="footer-rating">
          ★★★★★ <strong>4.9</strong> <small>(135 yorum)</small>
        </div>
        <p className="footer-copy">© 2026 Tüm hakları saklıdır.</p>
      </div>
    </footer>
  )
}

export default App