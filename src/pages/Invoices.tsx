'use client'
import { useState } from 'react'
import { Card, Tabs, Btn, Modal, FormGroup, Input, Select, Textarea, fmt, statusBadge } from '../components/ui'
import type { Invoice, InvoiceStatus } from '../lib/store'

interface Props { invoices: Invoice[]; projectId: number; onStatusChange: (id: string, s: InvoiceStatus) => void; onAdd: (inv: Omit<Invoice, 'id'>) => void }

const CATS = ['Obsada','Sprzęt kamerowy','Oświetlenie','Dźwięk','Lokacja','Catering','Post-produkcja','Efekty specjalne','Transport','Scenografia','Kostiumy','Inne']
const SCENES = ['Zdjęcia — Pln. 1','Zdjęcia — Pln. 2','Zdjęcia — Pln. 3','Zdjęcia — Pln. 4','Post-produkcja','Gala główna','Pre-event','Inny']

const EMPTY = { vendor: '', category: CATS[0], scene: SCENES[0], netto: '', date: new Date().toISOString().slice(0,10), due: '', description: '' }

export default function Invoices({ invoices, projectId, onStatusChange, onAdd }: Props) {
  const [tab, setTab] = useState('Wszystkie')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const f = (k: string) => (v: string) => setForm(prev => ({ ...prev, [k]: v }))

  const rows = invoices.filter(i => {
    if (tab === 'Do akceptacji') return i.status === 'pending'
    if (tab === 'Zaakceptowane') return i.status === 'accepted'
    if (tab === 'Opłacone') return i.status === 'paid'
    return true
  })

  const totalPending = invoices.filter(i => i.status === 'pending').reduce((s, i) => s + i.brutto, 0)
  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.brutto, 0)

  const handleAdd = () => {
    if (!form.vendor || !form.netto) return
    const netto = Number(form.netto)
    onAdd({ vendor: form.vendor, category: form.category, scene: form.scene, netto, brutto: Math.round(netto * 1.23), date: form.date, due: form.due, description: form.description, status: 'pending', projectId })
    setForm(EMPTY); setModal(false)
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px', fontFamily: 'JetBrains Mono', marginBottom: 6 }}>Do akceptacji</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--gold)', fontFamily: 'JetBrains Mono' }}>{fmt(totalPending)} PLN</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{invoices.filter(i => i.status === 'pending').length} faktur czeka</div>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px', fontFamily: 'JetBrains Mono', marginBottom: 6 }}>Opłacone</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--green)', fontFamily: 'JetBrains Mono' }}>{fmt(totalPaid)} PLN</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{invoices.filter(i => i.status === 'paid').length} faktur</div>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <Btn onClick={() => setModal(true)} style={{ fontSize: 14, padding: '10px 20px' }}>+ Nowa faktura</Btn>
        </div>
      </div>

      <Tabs tabs={['Wszystkie','Do akceptacji','Zaakceptowane','Opłacone']} active={tab} onChange={setTab} />

      <Card>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr><th>Nr faktury</th><th>Podwykonawca</th><th>Kategoria</th><th>Scena/Event</th><th style={{ textAlign: 'right' }}>Netto</th><th style={{ textAlign: 'right' }}>Brutto</th><th>Termin</th><th>Status</th><th>Akcje</th></tr>
            </thead>
            <tbody>
              {rows.map(inv => (
                <tr key={inv.id}>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--muted)' }}>{inv.id}</td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{inv.vendor}</div>
                    {inv.description && <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{inv.description}</div>}
                  </td>
                  <td style={{ fontSize: 12 }}>{inv.category}</td>
                  <td style={{ fontSize: 12, color: 'var(--muted)' }}>{inv.scene}</td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', fontSize: 12 }}>{fmt(inv.netto)}</td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', fontWeight: 600 }}>{fmt(inv.brutto)}</td>
                  <td style={{ fontSize: 12 }}>{inv.due}</td>
                  <td>{statusBadge(inv.status)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {inv.status === 'pending' && <Btn size="sm" variant="success" onClick={() => onStatusChange(inv.id, 'accepted')}>✓ Akceptuj</Btn>}
                      {inv.status === 'accepted' && <Btn size="sm" onClick={() => onStatusChange(inv.id, 'paid')}>Opłacona</Btn>}
                      {inv.status === 'pending' && <Btn size="sm" variant="danger" onClick={() => onStatusChange(inv.id, 'rejected')}>✗</Btn>}
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={9} style={{ textAlign: 'center', color: 'var(--muted)', padding: 24 }}>Brak faktur</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>

      {modal && (
        <Modal title="Nowa faktura podwykonawcy" onClose={() => setModal(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <FormGroup label="Podwykonawca"><Input value={form.vendor} onChange={f('vendor')} placeholder="Nazwa firmy / osoby" /></FormGroup>
            <FormGroup label="Kategoria kosztów"><Select value={form.category} onChange={f('category')} options={CATS.map(c => ({ value: c, label: c }))} /></FormGroup>
            <FormGroup label="Scena / Etap produkcji"><Select value={form.scene} onChange={f('scene')} options={SCENES.map(s => ({ value: s, label: s }))} /></FormGroup>
            <FormGroup label="Kwota netto (PLN)"><Input type="number" value={form.netto} onChange={f('netto')} placeholder="0" /></FormGroup>
            <FormGroup label="Data wystawienia"><Input type="date" value={form.date} onChange={f('date')} /></FormGroup>
            <FormGroup label="Termin płatności"><Input type="date" value={form.due} onChange={f('due')} /></FormGroup>
            <div style={{ gridColumn: '1/-1' }}>
              <FormGroup label="Opis usługi"><Textarea value={form.description} onChange={f('description')} placeholder="Opis co obejmuje faktura..." rows={2} /></FormGroup>
            </div>
            {form.netto && <div style={{ gridColumn: '1/-1', fontSize: 13, color: 'var(--muted)' }}>Brutto (23% VAT): <strong style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}>{fmt(Number(form.netto) * 1.23)} PLN</strong></div>}
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 20 }}>
            <Btn variant="ghost" onClick={() => setModal(false)}>Anuluj</Btn>
            <Btn onClick={handleAdd}>Zapisz fakturę</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}