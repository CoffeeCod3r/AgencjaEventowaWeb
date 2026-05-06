'use client'
import { useState } from 'react'
import { Card, Btn, Modal, FormGroup, Input, Textarea, Select } from '../components/ui'
import type { DiaryEntry } from '../lib/store'

interface Props { diary: DiaryEntry[]; projectId: number; onAdd: (e: Omit<DiaryEntry, 'id'>) => void }

const AUTHORS = ['Piotr Marek (Producent)','Anna Nowak (KP)','Krzysztof Dąbrowski (Reżyser)','Marta Zając (Koordynator)']
const EMPTY = { date: new Date().toISOString().slice(0,10), scene: '', location: '', callTime: '07:00', wrapTime: '19:00', weather: '', crew: '0', text: '', issues: '', author: AUTHORS[1] }

export default function ProductionDiary({ diary, projectId, onAdd }: Props) {
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const f = (k: string) => (v: string) => setForm(p => ({ ...p, [k]: v }))

  const handleAdd = () => {
    if (!form.text.trim()) return
    onAdd({ ...form, crew: Number(form.crew), projectId })
    setForm(EMPTY); setModal(false)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)' }}>Dziennik Produkcji</h2>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>Raporty dzienne z planu zdjęciowego — {diary.length} wpisów</p>
        </div>
        <Btn onClick={() => setModal(true)}>+ Nowy raport dzienny</Btn>
      </div>

      {diary.map((entry, idx) => (
        <Card key={entry.id} style={{ marginBottom: 14 }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 40, height: 40, background: idx === 0 ? 'rgba(255,107,53,.15)' : 'var(--surface2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${idx === 0 ? 'rgba(255,107,53,.3)' : 'var(--border)'}` }}>
                <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, color: idx === 0 ? 'var(--accent)' : 'var(--muted)' }}>D{diary.length - idx}</span>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)' }}>{entry.date} — {entry.scene}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>📍 {entry.location}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right', fontSize: 12 }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--muted)' }}>{entry.callTime} – {entry.wrapTime}</div>
              <div style={{ color: 'var(--muted)', marginTop: 2 }}>👥 Ekipa: {entry.crew} osób</div>
            </div>
          </div>

          {/* Meta row */}
          <div style={{ display: 'flex', gap: 20, marginBottom: 14 }}>
            {[
              { label: '🌤 Pogoda', value: entry.weather || '—' },
              { label: '⏰ Call time', value: entry.callTime },
              { label: '🎬 Wrap', value: entry.wrapTime },
              { label: '👥 Ekipa', value: `${entry.crew} osób` },
            ].map(m => (
              <div key={m.label} style={{ flex: 1, background: 'var(--surface2)', borderRadius: 7, padding: '8px 12px' }}>
                <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 3 }}>{m.label}</div>
                <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{m.value}</div>
              </div>
            ))}
          </div>

          {/* Text */}
          <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.7, marginBottom: entry.issues ? 12 : 0 }}>
            {entry.text}
          </div>

          {/* Issues */}
          {entry.issues && (
            <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.2)', borderRadius: 7 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '.8px', marginBottom: 4 }}>⚠ Problemy / Uwagi</div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{entry.issues}</div>
            </div>
          )}

          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 12 }}>— {entry.author}</div>
        </Card>
      ))}

      {diary.length === 0 && (
        <Card>
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🎬</div>
            <div style={{ fontSize: 15, fontWeight: 500 }}>Brak wpisów w dzienniku</div>
            <div style={{ fontSize: 13, marginTop: 8 }}>Dodaj pierwszy raport z planu zdjęciowego</div>
          </div>
        </Card>
      )}

      {modal && (
        <Modal title="Nowy raport dzienny — plan zdjęciowy" onClose={() => setModal(false)} wide>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 14 }}>
            <FormGroup label="Data"><Input type="date" value={form.date} onChange={f('date')} /></FormGroup>
            <FormGroup label="Scena / Etap"><Input value={form.scene} onChange={f('scene')} placeholder="np. Scena 14 — Komisariat" /></FormGroup>
            <FormGroup label="Lokacja"><Input value={form.location} onChange={f('location')} placeholder="np. Studio Praga, Warszawa" /></FormGroup>
            <FormGroup label="Call time"><Input type="time" value={form.callTime} onChange={f('callTime')} /></FormGroup>
            <FormGroup label="Wrap time"><Input type="time" value={form.wrapTime} onChange={f('wrapTime')} /></FormGroup>
            <FormGroup label="Liczba osób w ekipie"><Input type="number" value={form.crew} onChange={f('crew')} placeholder="0" /></FormGroup>
            <FormGroup label="Pogoda / Warunki"><Input value={form.weather} onChange={f('weather')} placeholder="np. Słonecznie, 18°C" /></FormGroup>
            <FormGroup label="Sporządził(a)">
              <Select value={form.author} onChange={f('author')} options={AUTHORS.map(a => ({ value: a, label: a }))} />
            </FormGroup>
          </div>
          <div style={{ display: 'grid', gap: 14 }}>
            <FormGroup label="Opis dnia zdjęciowego">
              <Textarea value={form.text} onChange={f('text')} rows={4} placeholder="Opisz co zostało nakręcone, postęp prac, warunki, osiągnięcia..." />
            </FormGroup>
            <FormGroup label="Problemy / Uwagi (opcjonalnie)">
              <Textarea value={form.issues} onChange={f('issues')} rows={2} placeholder="Opóźnienia, problemy techniczne, zmiany w planie..." />
            </FormGroup>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 20 }}>
            <Btn variant="ghost" onClick={() => setModal(false)}>Anuluj</Btn>
            <Btn onClick={handleAdd}>Zapisz raport</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}