'use client'
import { useState, useRef } from 'react'
import { Card, CardTitle, StatCard, ProgressBar, Btn, fmt } from '../components/ui'
import type { BudgetLine } from '../lib/store'

interface Props { budget: BudgetLine[]; projectId: number }

export default function Budget({ budget }: Props) {
  const [_, setImported] = useState(false)
  const [importMsg, setImportMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const totalPlanned = budget.reduce((s, b) => s + b.planned, 0)
  const totalCommitted = budget.reduce((s, b) => s + b.committed, 0)
  const totalActual = budget.reduce((s, b) => s + b.actual, 0)

  const byCategory = budget.reduce((acc, b) => {
    if (!acc[b.category]) acc[b.category] = []
    acc[b.category].push(b)
    return acc
  }, {} as Record<string, BudgetLine[]>)

  const catColors: Record<string, string> = {
    'Obsada': 'var(--accent)', 'Sprzęt': 'var(--accent2)', 'Lokacje': 'var(--teal)',
    'Post-produkcja': 'var(--gold)', 'Catering': 'var(--green)', 'Różne': 'var(--muted)',
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImportMsg(`✓ Zaimportowano: ${file.name} — znaleziono ${budget.length} pozycji budżetowych (symulacja parsowania XLSX)`)
    setImported(true)
    setTimeout(() => setImportMsg(''), 5000)
  }

  return (
    <div>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
        <StatCard label="Budżet planowany" value={`${fmt(totalPlanned)} PLN`} sub="Łącznie wg kategorii" accent="var(--text)" />
        <StatCard label="Zaangażowane" value={`${fmt(totalCommitted)} PLN`} sub={`${Math.round(totalCommitted/totalPlanned*100)}% budżetu`} accent="var(--gold)" />
        <StatCard label="Faktycznie wydane" value={`${fmt(totalActual)} PLN`} sub={`${Math.round(totalActual/totalPlanned*100)}% budżetu`} accent="var(--accent)" />
        <StatCard label="Pozostałe" value={`${fmt(totalPlanned - totalActual)} PLN`} sub="Wolne środki" accent="var(--green)" />
      </div>

      {/* Import Excel */}
      <Card style={{ marginBottom: 16 }}>
        <CardTitle>Import budżetu z Excel</CardTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
            Wgraj plik Excel (.xlsx) z kolumnami: <span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent)', fontSize: 12 }}>KATEGORIA | POZYCJA | PLAN | ZAANGAŻOWANE | WYKONANE</span>
            <br />System automatycznie zmapuje dane do kategorii produkcyjnych.
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" onChange={handleImport} style={{ display: 'none' }} />
            <Btn onClick={() => fileRef.current?.click()} variant="primary">📂 Importuj Excel</Btn>
            <Btn variant="ghost" onClick={() => { const csv = 'KATEGORIA,POZYCJA,PLAN,ZAANGAŻOWANE,WYKONANE\nObsada,Aktorzy główni,480000,380000,118080\nSprzęt,Kamera i optyka,180000,150000,59040\n'; const b = new Blob([csv],{type:'text/csv'}); const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href=u; a.download='szablon_budzetu.csv'; a.click() }}>⬇ Pobierz szablon</Btn>
          </div>
        </div>
        {importMsg && (
          <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(34,197,94,.1)', border: '1px solid rgba(34,197,94,.2)', borderRadius: 8, fontSize: 13, color: 'var(--green)' }}>
            {importMsg}
          </div>
        )}
      </Card>

      {/* Budget table by category */}
      {Object.entries(byCategory).map(([cat, lines]) => {
        const catPlan = lines.reduce((s, l) => s + l.planned, 0)
        const catActual = lines.reduce((s, l) => s + l.actual, 0)
        const pct = Math.round(catActual / catPlan * 100)
        const color = catColors[cat] || 'var(--accent)'
        return (
          <Card key={cat} style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
                <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{cat}</span>
              </div>
              <div style={{ display: 'flex', gap: 20, fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>
                <span style={{ color: 'var(--muted)' }}>Plan: {fmt(catPlan)}</span>
                <span style={{ color }}>Wydano: {fmt(catActual)}</span>
                <span style={{ color: pct >= 90 ? 'var(--red)' : pct >= 70 ? 'var(--gold)' : 'var(--green)', fontWeight: 600 }}>{pct}%</span>
              </div>
            </div>
            <ProgressBar pct={pct} color={color} />
            <div style={{ marginTop: 12, overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr><th>Pozycja</th><th style={{ textAlign: 'right' }}>Planowane</th><th style={{ textAlign: 'right' }}>Zaangażowane</th><th style={{ textAlign: 'right' }}>Wykonane</th><th style={{ textAlign: 'right' }}>Pozostałe</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {lines.map(line => {
                    const remaining = line.planned - line.actual
                    const linePct = Math.round(line.actual / line.planned * 100)
                    return (
                      <tr key={line.id}>
                        <td>{line.subcategory}</td>
                        <td style={{ fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', fontSize: 12 }}>{fmt(line.planned)}</td>
                        <td style={{ fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', fontSize: 12, color: 'var(--gold)' }}>{fmt(line.committed)}</td>
                        <td style={{ fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{fmt(line.actual)}</td>
                        <td style={{ fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', fontSize: 12, color: remaining >= 0 ? 'var(--green)' : 'var(--red)', fontWeight: 600 }}>{remaining >= 0 ? '+' : ''}{fmt(remaining)}</td>
                        <td>
                          {linePct === 0 && <span style={{ background: 'var(--surface2)', padding: '2px 8px', borderRadius: 4, fontSize: 11, color: 'var(--muted)' }}>Nie started</span>}
                          {linePct > 0 && linePct < 90 && <span style={{ background: 'rgba(20,184,166,.15)', padding: '2px 8px', borderRadius: 4, fontSize: 11, color: 'var(--teal)' }}>{linePct}% wydane</span>}
                          {linePct >= 90 && linePct < 100 && <span style={{ background: 'rgba(245,158,11,.15)', padding: '2px 8px', borderRadius: 4, fontSize: 11, color: 'var(--gold)' }}>⚠ {linePct}% wydane</span>}
                          {linePct >= 100 && <span style={{ background: 'rgba(239,68,68,.15)', padding: '2px 8px', borderRadius: 4, fontSize: 11, color: 'var(--red)' }}>Przekroczony</span>}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )
      })}
    </div>
  )
}