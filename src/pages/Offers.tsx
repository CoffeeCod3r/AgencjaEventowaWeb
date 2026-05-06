'use client'
import { useState } from 'react'
import { Card, CardTitle, Btn, Modal, FormGroup, Input, Textarea, fmt, statusBadge } from '../components/ui'
import type { Offer } from '../lib/store'

interface Props { offers: Offer[]; projectId: number; onAdd: (o: Omit<Offer,'id'>) => void; onRevise: (id: string) => void; onAccept: (id: string) => void }
const EMPTY_OFFER = { title: '', client: '', value: '', valid: '', notes: '' }

export default function Offers({ offers, projectId, onAdd, onRevise, onAccept }: Props) {
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(EMPTY_OFFER)
  const f = (k: string) => (v: string) => setForm(p => ({ ...p, [k]: v }))

  const handleAdd = () => {
    if (!form.title || !form.client) return
    onAdd({ title: form.title, client: form.client, value: Number(form.value), valid: form.valid, notes: form.notes, rev: 1, status: 'draft', projectId })
    setForm(EMPTY_OFFER); setModal(false)
  }

  const totalAccepted = offers.filter(o => o.status === 'accepted').reduce((s, o) => s + o.value, 0)
  const totalPipeline = offers.filter(o => ['draft','review'].includes(o.status)).reduce((s, o) => s + o.value, 0)

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px', fontFamily: 'JetBrains Mono, monospace', marginBottom: 6 }}>Zaakceptowane</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--green)', fontFamily: 'JetBrains Mono, monospace' }}>{fmt(totalAccepted)} PLN</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{offers.filter(o => o.status === 'accepted').length} ofert wygranych</div>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px', fontFamily: 'JetBrains Mono, monospace', marginBottom: 6 }}>Pipeline</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--gold)', fontFamily: 'JetBrains Mono, monospace' }}>{fmt(totalPipeline)} PLN</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{offers.filter(o => ['draft','review'].includes(o.status)).length} w negocjacjach</div>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <Btn onClick={() => setModal(true)} style={{ fontSize: 14, padding: '10px 20px' }}>+ Nowa oferta</Btn>
        </div>
      </div>

      <Card>
        <CardTitle>Oferty — rewizje wycen</CardTitle>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr><th>Nr</th><th>Tytuł</th><th>Klient</th><th style={{ textAlign: 'right' }}>Wartość</th><th>Rewizja</th><th>Ważna do</th><th>Status</th><th>Akcje</th></tr>
            </thead>
            <tbody>
              {offers.map(o => (
                <tr key={o.id}>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--muted)' }}>{o.id}</td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{o.title}</div>
                    {o.notes && <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{o.notes}</div>}
                  </td>
                  <td style={{ fontWeight: 500 }}>{o.client}</td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', fontWeight: 600 }}>{fmt(o.value)} PLN</td>
                  <td style={{ textAlign: 'center' }}><span style={{ background: 'var(--surface2)', padding: '2px 8px', borderRadius: 4, fontSize: 11, color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }}>Rev. {o.rev}</span></td>
                  <td style={{ fontSize: 12 }}>{o.valid}</td>
                  <td>{statusBadge(o.status)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {o.status !== 'accepted' && o.status !== 'rejected' && <Btn size="sm" variant="purple" onClick={() => onRevise(o.id)}>↻ Rewizja</Btn>}
                      {o.status === 'review' && <Btn size="sm" variant="success" onClick={() => onAccept(o.id)}>✓ Wygrany</Btn>}
                    </div>
                  </td>
                </tr>
              ))}
              {offers.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', color: 'var(--muted)', padding: 24 }}>Brak ofert</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>

      {modal && (
        <Modal title="Nowa oferta dla klienta" onClose={() => setModal(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <FormGroup label="Tytuł oferty"><Input value={form.title} onChange={f('title')} placeholder="np. Produkcja spotu 30s" /></FormGroup>
            <FormGroup label="Klient"><Input value={form.client} onChange={f('client')} placeholder="Nazwa firmy" /></FormGroup>
            <FormGroup label="Wartość netto (PLN)"><Input type="number" value={form.value} onChange={f('value')} placeholder="0" /></FormGroup>
            <FormGroup label="Ważna do"><Input type="date" value={form.valid} onChange={f('valid')} /></FormGroup>
            <div style={{ gridColumn: '1/-1' }}><FormGroup label="Notatki do oferty"><Textarea value={form.notes} onChange={f('notes')} rows={2} placeholder="Zakres, warunki, uwagi..." /></FormGroup></div>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 20 }}>
            <Btn variant="ghost" onClick={() => setModal(false)}>Anuluj</Btn>
            <Btn onClick={handleAdd}>Zapisz ofertę</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}