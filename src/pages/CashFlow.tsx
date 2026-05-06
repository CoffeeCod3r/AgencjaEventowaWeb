'use client'
import { Card, CardTitle, fmt } from '../components/ui'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, LineChart, Line } from 'recharts'

const MONTHLY = [
  { m: 'Sty', inc: 0,       exp: 85000,  cat_prod: 60000,  cat_post: 0,      cat_event: 0 },
  { m: 'Lut', inc: 0,       exp: 210000, cat_prod: 180000, cat_post: 0,      cat_event: 30000 },
  { m: 'Mar', inc: 400000,  exp: 340000, cat_prod: 240000, cat_post: 60000,  cat_event: 40000 },
  { m: 'Kwi', inc: 280000,  exp: 480000, cat_prod: 320000, cat_post: 100000, cat_event: 60000 },
  { m: 'Maj', inc: 520000,  exp: 290000, cat_prod: 180000, cat_post: 80000,  cat_event: 30000 },
  { m: 'Cze', inc: 600000,  exp: 380000, cat_prod: 200000, cat_post: 140000, cat_event: 40000 },
  { m: 'Lip', inc: 480000,  exp: 420000, cat_prod: 160000, cat_post: 200000, cat_event: 60000 },
  { m: 'Sie', inc: 350000,  exp: 310000, cat_prod: 100000, cat_post: 180000, cat_event: 30000 },
  { m: 'Wrz', inc: 420000,  exp: 180000, cat_prod: 40000,  cat_post: 120000, cat_event: 20000 },
  { m: 'Paź', inc: 200000,  exp: 80000,  cat_prod: 0,      cat_post: 80000,  cat_event: 0 },
  { m: 'Lis', inc: 50000,   exp: 30000,  cat_prod: 0,      cat_post: 30000,  cat_event: 0 },
  { m: 'Gru', inc: 0,       exp: 0,      cat_prod: 0,      cat_post: 0,      cat_event: 0 },
]

const chartData = MONTHLY.map(d => ({ ...d, saldo: d.inc - d.exp, kumulatywne: 0 }))
let kum = 0
chartData.forEach(d => { kum += d.inc - d.exp; d.kumulatywne = kum })

const fmt2 = (v: number) => `${(v/1000).toFixed(0)}k`
const tooltip = { contentStyle: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'Inter, sans-serif', fontSize: 12, color: 'var(--text)' } }

export default function CashFlow() {
  const totalInc = MONTHLY.reduce((s, d) => s + d.inc, 0)
  const totalExp = MONTHLY.reduce((s, d) => s + d.exp, 0)
  const phases = [
    { label: 'Przygotowanie', months: 'Sty–Lut', amount: -295000, color: 'var(--muted)' },
    { label: 'Produkcja (zdjęcia)', months: 'Mar–Cze', amount: MONTHLY.slice(2,6).reduce((s,d) => s + d.inc - d.exp, 0), color: 'var(--accent)' },
    { label: 'Post-produkcja', months: 'Lip–Wrz', amount: MONTHLY.slice(6,9).reduce((s,d) => s + d.inc - d.exp, 0), color: 'var(--accent2)' },
    { label: 'Dostarczenie', months: 'Paź–Gru', amount: MONTHLY.slice(9).reduce((s,d) => s + d.inc - d.exp, 0), color: 'var(--teal)' },
  ]

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { l: 'Łączne wpływy', v: fmt(totalInc) + ' PLN', s: 'Plan roczny', c: 'var(--green)' },
          { l: 'Łączne wydatki', v: fmt(totalExp) + ' PLN', s: 'Plan roczny', c: 'var(--accent)' },
          { l: 'Saldo projektu', v: (totalInc - totalExp > 0 ? '+' : '') + fmt(totalInc - totalExp) + ' PLN', s: 'Nadwyżka/deficyt', c: totalInc > totalExp ? 'var(--green)' : 'var(--red)' },
          { l: 'ROI', v: totalExp > 0 ? `${((totalInc - totalExp) / totalExp * 100).toFixed(1)}%` : '—', s: 'Zwrot z inwestycji', c: 'var(--teal)' },
        ].map((s, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px', fontFamily: 'JetBrains Mono, monospace', marginBottom: 6 }}>{s.l}</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: s.c, fontFamily: 'JetBrains Mono, monospace' }}>{s.v}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{s.s}</div>
          </div>
        ))}
      </div>

      <Card style={{ marginBottom: 16 }}>
        <CardTitle>Wpływy vs Wydatki — 2025 (w tysiącach PLN)</CardTitle>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="m" tick={{ fontSize: 11, fill: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }} />
            <YAxis tickFormatter={fmt2} tick={{ fontSize: 11, fill: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }} />
            <Tooltip {...tooltip} formatter={(v: any, n: any) => [`${fmt(typeof v === 'number' ? v : 0)} PLN`, n === 'inc' ? 'Wpływy' : n === 'exp' ? 'Wydatki' : 'Saldo']} />
            <Legend formatter={v => v === 'inc' ? 'Wpływy' : v === 'exp' ? 'Wydatki' : 'Saldo'} wrapperStyle={{ fontSize: 12, fontFamily: 'Inter, sans-serif', color: 'var(--muted)' }} />
            <Bar dataKey="inc" fill="#22C55E" name="inc" radius={[3,3,0,0]} opacity={0.85} />
            <Bar dataKey="exp" fill="#FF6B35" name="exp" radius={[3,3,0,0]} opacity={0.85} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card>
          <CardTitle>Saldo kumulatywne — przepływ gotówki</CardTitle>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="m" tick={{ fontSize: 10, fill: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }} />
              <YAxis tickFormatter={fmt2} tick={{ fontSize: 10, fill: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }} />
              <Tooltip {...tooltip} formatter={(v: any) => [`${fmt(typeof v === 'number' ? v : 0)} PLN`, 'Saldo kumulatywne']} />
              <Line type="monotone" dataKey="kumulatywne" stroke="var(--teal)" strokeWidth={2} dot={{ fill: 'var(--teal)', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardTitle>Cash Flow wg faz produkcji</CardTitle>
          {phases.map(p => (
            <div key={p.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 13, color: 'var(--text)' }}>{p.label}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{p.months}</div>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, fontSize: 14, color: p.amount >= 0 ? 'var(--green)' : 'var(--accent)' }}>
                {p.amount >= 0 ? '+' : ''}{fmt(p.amount)} PLN
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}