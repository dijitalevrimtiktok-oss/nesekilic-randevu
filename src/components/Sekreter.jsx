import { useState, useRef, useEffect } from 'react'

const QUICK_REPLIES = [
  { id: 'hizmetler', label: 'Hizmetlerinizi görmek istiyorum' },
  { id: 'randevu', label: 'Randevu almak istiyorum' },
  { id: 'fiyatlar', label: 'Fiyatlar hakkında bilgi' },
  { id: 'adres', label: 'Adres ve iletişim' },
]

const HIZMETLER = [
  '✨ Medikal Cilt Bakımı',
  '💧 Hydrafacial',
  '❄️ Buz Lazer Epilasyon',
  '🌸 Bölgesel İncelme',
  '💋 Dudak Vitamini',
  '👁️ Kirpik Lifting',
  '💇‍♀️ Saç Vitamini',
  '🎨 Kalıcı Makyaj',
]

const AUTO_REPLIES = {
  hizmetler: {
    text: 'Size sunduğumuz hizmetlerimiz:',
    extra: HIZMETLER,
  },
  randevu: {
    text: 'Randevu almak için aşağıdaki formu doldurmanız yeterli! 👇',
    scrollTo: 'randevu',
  },
  fiyatlar: {
    text: 'Fiyat bilgisi için lütfen 📞 0540 358 58 41 numaralı telefondan bize ulaşın. Size özel fiyat teklifi sunmaktan mutluluk duyarız!',
  },
  adres: {
    text: 'Adresimiz: Çenedağ, Talgır Sk. No:3 Kat:2, 41900 Derince/Kocaeli\n\n📞 0540 358 58 41\n\n📍 Google Maps\'te görmek için iletişim bölümüne göz atabilirsiniz.',
  },
}

function Sekreter() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Merhaba! 👋 Size nasıl yardımcı olabilirim?' },
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const msgIdRef = useRef(2)

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, open])

  const addMessage = (type, text, extra) => {
    const id = msgIdRef.current++
    setMessages(prev => [...prev, { id, type, text, extra }])
  }

  const handleQuickReply = (replyId) => {
    const reply = QUICK_REPLIES.find(r => r.id === replyId)
    if (reply) addMessage('user', reply.label)

    setTimeout(() => {
      const auto = AUTO_REPLIES[replyId]
      if (auto) {
        addMessage('bot', auto.text, auto.extra)
        if (auto.scrollTo) {
          setTimeout(() => {
            setOpen(false)
            const el = document.getElementById(auto.scrollTo)
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 1500)
        }
      }
    }, 500)
  }

  const handleSend = (e) => {
    e?.preventDefault()
    const text = input.trim()
    if (!text) return

    addMessage('user', text)
    setInput('')

    setTimeout(() => {
      const lower = text.toLowerCase()
      if (lower.includes('hizmet') || lower.includes('servis') || lower.includes('işlem')) {
        addMessage('bot', 'Size sunduğumuz hizmetlerimiz:', HIZMETLER)
      } else if (lower.includes('randevu') || lower.includes('rezervasyon')) {
        addMessage('bot', 'Randevu almak için aşağıdaki formu doldurabilirsiniz! 👇')
        setTimeout(() => {
          setOpen(false)
          const el = document.getElementById('randevu')
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 1500)
      } else if (lower.includes('fiyat') || lower.includes('ücret') || lower.includes('ne kadar')) {
        addMessage('bot', 'Fiyat bilgisi için lütfen 📞 0540 358 58 41 numaralı telefondan bize ulaşın.')
      } else if (lower.includes('adres') || lower.includes('nerede') || lower.includes('konum') || lower.includes('ulaş')) {
        addMessage('bot', 'Adresimiz: Çenedağ, Talgır Sk. No:3 Kat:2, 41900 Derince/Kocaeli\n\n📞 0540 358 58 41')
      } else if (lower.includes('merhaba') || lower.includes('selam') || lower.includes('iyi') || lower.includes('naber')) {
        addMessage('bot', 'Merhaba! 👋 Size nasıl yardımcı olabilirim?')
      } else {
        addMessage('bot', 'Size en iyi şekilde yardımcı olabilmemiz için lütfen bizi arayın: 📞 0540 358 58 41')
      }
    }, 600)
  }

  return (
    <>
      {/* Chat Bubble Button */}
      <button
        className={`sekreter-btn ${open ? 'active' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="AI Sekreter"
      >
        {open ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="sekreter-window">
          {/* Header */}
          <div className="sekreter-header">
            <div className="sekreter-header-info">
              <div className="sekreter-avatar">👩‍💼</div>
              <div>
                <div className="sekreter-title">Neşe Kılıç Güzellik Salonu</div>
                <div className="sekreter-subtitle">AI Sekreter</div>
              </div>
            </div>
            <button className="sekreter-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          {/* Messages */}
          <div className="sekreter-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`sekreter-msg ${msg.type}`}>
                <div className="sekreter-msg-text">{msg.text}</div>
                {msg.extra && Array.isArray(msg.extra) && (
                  <div className="sekreter-msg-list">
                    {msg.extra.map((item, i) => (
                      <div key={i} className="sekreter-msg-item">{item}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="sekreter-quick">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr.id}
                className="sekreter-quick-btn"
                onClick={() => handleQuickReply(qr.id)}
              >
                {qr.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form className="sekreter-input-wrap" onSubmit={handleSend}>
            <input
              type="text"
              className="sekreter-input"
              placeholder="Mesajınızı yazın..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="sekreter-send">→</button>
          </form>
        </div>
      )}

      <style>{`
        .sekreter-btn {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #C9A96E;
          color: white;
          border: none;
          font-size: 24px;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(201,169,110,0.4);
          z-index: 9999;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sekreter-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 28px rgba(201,169,110,0.5);
        }
        .sekreter-btn.active {
          background: #A8884A;
          transform: rotate(90deg);
        }

        .sekreter-window {
          position: fixed;
          bottom: 92px;
          right: 24px;
          width: 360px;
          max-width: calc(100vw - 48px);
          max-height: 520px;
          background: #FFFFFF;
          border-radius: 16px;
          box-shadow: 0 8px 40px rgba(0,0,0,0.15);
          z-index: 9998;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: slideUp 0.3s ease;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .sekreter-header {
          background: #C9A96E;
          color: white;
          padding: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .sekreter-header-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sekreter-avatar {
          font-size: 28px;
        }
        .sekreter-title {
          font-weight: 600;
          font-size: 14px;
        }
        .sekreter-subtitle {
          font-size: 12px;
          opacity: 0.85;
        }
        .sekreter-close {
          background: none;
          border: none;
          color: white;
          font-size: 18px;
          cursor: pointer;
          opacity: 0.8;
        }
        .sekreter-close:hover { opacity: 1; }

        .sekreter-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          background: #FFF8F0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .sekreter-msg {
          max-width: 85%;
          animation: fadeIn 0.3s ease;
        }
        .sekreter-msg.user {
          align-self: flex-end;
        }
        .sekreter-msg.bot {
          align-self: flex-start;
        }
        .sekreter-msg-text {
          padding: 10px 14px;
          border-radius: 14px;
          font-size: 13px;
          line-height: 1.5;
          white-space: pre-line;
        }
        .sekreter-msg.user .sekreter-msg-text {
          background: #C9A96E;
          color: white;
          border-bottom-right-radius: 4px;
        }
        .sekreter-msg.bot .sekreter-msg-text {
          background: #FFFFFF;
          color: #2D2D2D;
          border: 1px solid #F5E6D3;
          border-bottom-left-radius: 4px;
        }
        .sekreter-msg-list {
          margin-top: 6px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .sekreter-msg-item {
          background: #FFFFFF;
          border: 1px solid #F5E6D3;
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 12px;
          color: #2D2D2D;
        }

        .sekreter-quick {
          padding: 10px 16px;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          background: #FFFDF5;
          border-top: 1px solid #F5E6D3;
        }
        .sekreter-quick-btn {
          background: #F5E6D3;
          border: none;
          border-radius: 50px;
          padding: 6px 12px;
          font-size: 11px;
          color: #2D2D2D;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .sekreter-quick-btn:hover {
          background: #C9A96E;
          color: white;
        }

        .sekreter-input-wrap {
          display: flex;
          padding: 10px 16px;
          gap: 8px;
          background: white;
          border-top: 1px solid #F5E6D3;
        }
        .sekreter-input {
          flex: 1;
          border: 2px solid #F5E6D3;
          border-radius: 50px;
          padding: 10px 16px;
          font-size: 13px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.3s;
        }
        .sekreter-input:focus {
          border-color: #C9A96E;
        }
        .sekreter-send {
          background: #C9A96E;
          color: white;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 16px;
          transition: background 0.3s;
        }
        .sekreter-send:hover {
          background: #A8884A;
        }

        @media (max-width: 480px) {
          .sekreter-window {
            right: 12px;
            bottom: 80px;
            max-width: calc(100vw - 24px);
            max-height: 440px;
          }
          .sekreter-btn {
            width: 48px;
            height: 48px;
            font-size: 20px;
            bottom: 16px;
            right: 16px;
          }
        }
      `}</style>
    </>
  )
}

export default Sekreter