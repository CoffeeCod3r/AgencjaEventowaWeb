'use client'
import { useState } from 'react'
import { Card, Btn } from '../components/ui'
import type { ChatMessage } from '../lib/store'

interface Props { messages: ChatMessage[]; projectId: number; onSend: (m: Omit<ChatMessage,'id'>) => void }

export default function Chat({ messages, projectId, onSend }: Props) {
  const [text, setText] = useState('')
  const [author, setAuthor] = useState('Anna Nowak')
  const AUTHORS = ['Piotr Marek','Anna Nowak','Krzysztof Dąbrowski','Marta Zając','Katarzyna Wiśniewska','Robert Kaczmarek']

  const handleSend = () => {
    if (!text.trim()) return
    onSend({ author, text, timestamp: new Date().toISOString(), projectId })
    setText('')
  }

  const avatarColor = (name: string) => {
    const colors = ['#FF6B35','#7C3AED','#14B8A6','#F59E0B','#22C55E','#3B82F6']
    const idx = AUTHORS.indexOf(name) % colors.length
    return colors[Math.max(0, idx)]
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)' }}>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)' }}>Czat Zespołu</h2>
        <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>Wewnętrzna komunikacja projektu · {messages.length} wiadomości</p>
      </div>

      {/* Messages */}
      <Card style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 0, padding: '16px 20px' }}>
        {messages.map((m, i) => {
          const color = avatarColor(m.author)
          const time = new Date(m.timestamp).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
          const date = new Date(m.timestamp).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })
          const prevDate = i > 0 ? new Date(messages[i-1].timestamp).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }) : null
          return (
            <div key={m.id}>
              {date !== prevDate && (
                <div style={{ textAlign: 'center', margin: '16px 0', fontSize: 11, color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }}>── {date} ──</div>
              )}
              <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12, color: '#fff', flexShrink: 0 }}>
                  {m.author.split(' ').map(n => n[0]).slice(0,2).join('')}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{m.author}</span>
                    <span style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }}>{time}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6, background: 'var(--surface2)', padding: '10px 14px', borderRadius: '0 10px 10px 10px', border: '1px solid var(--border)' }}>
                    {m.text}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
        {messages.length === 0 && (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 32 }}>💬</div>
            <div>Brak wiadomości — napisz pierwszą!</div>
          </div>
        )}
      </Card>

      {/* Input */}
      <div style={{ marginTop: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px', display: 'flex', gap: 10, alignItems: 'flex-end' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--muted)' }}>Jako:</span>
            <select value={author} onChange={e => setAuthor(e.target.value)} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 5, color: 'var(--text)', padding: '3px 8px', fontSize: 12, fontFamily: 'Inter, sans-serif', cursor: 'pointer', outline: 'none' }}>
              {AUTHORS.map(a => <option key={a} style={{ background: 'var(--surface)' }}>{a}</option>)}
            </select>
          </div>
          <textarea
            value={text} onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }}}
            placeholder="Wpisz wiadomość... (Enter = wyślij, Shift+Enter = nowa linia)"
            rows={2}
            style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 7, fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'var(--text)', background: 'var(--surface2)', outline: 'none', resize: 'none', width: '100%' }}
          />
        </div>
        <Btn onClick={handleSend} style={{ padding: '10px 18px', alignSelf: 'flex-end', flexShrink: 0 }}>➤ Wyślij</Btn>
      </div>
    </div>
  )
}