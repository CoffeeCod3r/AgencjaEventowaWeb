'use client'
import { Card, CardTitle, StatCard, ProgressBar, Grid, fmt, statusBadge } from '../components/ui'
import type { DB } from '../lib/store'

interface Props { data: DB; projectId: number; onToggleTask: (id: string) => void }

export default function Dashboard({ data, projectId, onToggleTask }: Props) {
  const proj = data.projects[projectId]
  const invoices = data.invoices.filter(i => i.projectId === projectId)
  const tasks = data.tasks.filter(t => t.projectId === projectId)
  const budget = data.budget.filter(b => b.projectId === projectId)
  const pending = invoices.filter(i => i.status === 'pending').length
  const openTasks = tasks.filter(t => !t.done).length

  const budgetByCategory = budget.reduce((acc, b) => {
    if (!acc[b.category]) acc[b.category] = { planned: 0, actual: 0 }
    acc[b.category].planned += b.planned
    acc[b.category].actual += b.actual
    return acc
  }, {} as Record<string, { planned: number; actual: number }>)

  const typeColors: Record<string, string> = { film: 'var(--accent2)', event: 'var(--accent)', commercial: 'var(--teal)', series: 'var(--accent2)' }

  return (
    <div>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
        <StatCard label="Budżet projektu" value={`${fmt(proj.budget)} PLN`} sub={proj.name} accent="var(--accent)" />
        <StatCard label="Wydatki dotąd" value={`${fmt(proj.spent)} PLN`} sub={`${Math.round(proj.spent / proj.budget * 100)}% budżetu`} accent="var(--gold)" />
        <StatCard label="Faktury do akceptacji" value={pending} sub={pending > 0 ? '⚠ Wymaga uwagi' : '✓ Wszystko OK'} accent={pending > 0 ? 'var(--red)' : 'var(--green)'} />
        <StatCard label="Postęp produkcji" value={`${proj.progress}%`} sub={`Status: ${proj.status}`} accent="var(--teal)" />
      </div>

      <Grid cols={2} gap={16}>
        {/* Budget overview */}
        <Card>
          <CardTitle>Budżet wg kategorii</CardTitle>
          {Object.entries(budgetByCategory).map(([cat, vals]) => {
            const pct = Math.round(vals.actual / vals.planned * 100)
            const colors = ['var(--accent)', 'var(--accent2)', 'var(--teal)', 'var(--gold)', 'var(--green)']
            const colorIdx = Object.keys(budgetByCategory).indexOf(cat) % colors.length
            return (
              <div key={cat} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: 'var(--text)' }}>{cat}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--muted)', fontSize: 11 }}>{fmt(vals.actual)} / {fmt(vals.planned)} PLN</span>
                </div>
                <ProgressBar pct={pct} color={colors[colorIdx]} />
              </div>
            )
          })}
        </Card>

        {/* Recent invoices */}
        <Card>
          <CardTitle>Ostatnie faktury</CardTitle>
          <table className="data-table">
            <thead><tr><th>Nr</th><th>Firma</th><th>Brutto</th><th>Status</th></tr></thead>
            <tbody>
              {invoices.slice(0, 5).map(inv => (
                <tr key={inv.id}>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--muted)' }}>{inv.id}</td>
                  <td style={{ fontWeight: 500 }}>{inv.vendor}</td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>{fmt(inv.brutto)}</td>
                  <td>{statusBadge(inv.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </Grid>

      <div style={{ marginTop: 16 }}>
        <Grid cols={2} gap={16}>
          {/* Open tasks */}
          <Card>
            <CardTitle>Zadania do zrobienia ({openTasks})</CardTitle>
            {tasks.filter(t => !t.done).slice(0, 5).map(t => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '9px 0', borderBottom: '1px solid var(--border)' }}>
                <button onClick={() => onToggleTask(t.id)}
                  style={{ width: 17, height: 17, borderRadius: 4, border: '1.5px solid var(--border)', background: t.done ? 'var(--green)' : 'transparent', cursor: 'pointer', flexShrink: 0, marginTop: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {t.done && <span style={{ color: '#000', fontSize: 9 }}>✓</span>}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{t.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{t.assign} · {t.due} · {statusBadge(t.prio)}</div>
                </div>
              </div>
            ))}
          </Card>

          {/* All projects overview */}
          <Card>
            <CardTitle>Wszystkie projekty</CardTitle>
            {data.projects.map(p => (
              <div key={p.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{p.client} · {fmt(p.budget)} PLN</div>
                  </div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {statusBadge(p.type)}
                    {statusBadge(p.status)}
                  </div>
                </div>
                <ProgressBar pct={p.progress} color={typeColors[p.type] || 'var(--accent)'} />
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4, fontFamily: 'JetBrains Mono, monospace' }}>{p.progress}% ukończone</div>
              </div>
            ))}
          </Card>
        </Grid>
      </div>
    </div>
  )
}