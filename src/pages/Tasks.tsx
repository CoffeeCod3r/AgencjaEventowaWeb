'use client'
import { useState } from 'react'
import { Card, CardTitle, Btn, Grid, FormGroup, Input, Select, statusBadge } from '../components/ui'
import type { Task, TaskPriority } from '../lib/store'

interface Props { tasks: Task[]; projectId: number; onToggle: (id: string) => void; onAdd: (t: Omit<Task,'id'>) => void }

const ASSIGNEES = ['Piotr Marek','Anna Nowak','Krzysztof Dąbrowski','Marta Zając','Katarzyna Wiśniewska','Robert Kaczmarek']
const CATS = ['Produkcja','Lokacje','Obsada','Kostiumy','Scenografia','Faktury','Klient','Logistyka','Post-produkcja','Inny']
const EMPTY = { title: '', assign: ASSIGNEES[0], due: '', prio: 'med' as TaskPriority, category: CATS[0] }

export default function Tasks({ tasks, projectId, onToggle, onAdd }: Props) {
  const [form, setForm] = useState(EMPTY)
  const [filter, setFilter] = useState('Wszystkie')
  const f = (k: string) => (v: string) => setForm(p => ({ ...p, [k]: v }))

  const categories = ['Wszystkie', ...Array.from(new Set(tasks.map(t => t.category)))]
  const rows = filter === 'Wszystkie' ? tasks : tasks.filter(t => t.category === filter)

  const done = tasks.filter(t => t.done).length
  const pct = tasks.length > 0 ? Math.round(done / tasks.length * 100) : 0

  const handleAdd = () => {
    if (!form.title.trim()) return
    onAdd({ ...form, done: false, status: 'new', projectId })
    setForm(EMPTY)
  }

  const prioColor = (p: string) => p === 'high' ? 'var(--red)' : p === 'med' ? 'var(--gold)' : 'var(--muted)'

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { l: 'Wszystkie', v: tasks.length, c: 'var(--text)' },
          { l: 'Ukończone', v: done, c: 'var(--green)' },
          { l: 'W trakcie', v: tasks.filter(t => t.status === 'progress').length, c: 'var(--gold)' },
          { l: 'Nowe', v: tasks.filter(t => t.status === 'new' && !t.done).length, c: 'var(--accent2)' },
        ].map(s => (
          <div key={s.l} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px', fontFamily: 'JetBrains Mono, monospace', marginBottom: 6 }}>{s.l}</div>
            <div style={{ fontSize: 28, fontWeight: 600, color: s.c, fontFamily: 'JetBrains Mono, monospace' }}>{s.v}</div>
          </div>
        ))}
      </div>

      <Grid cols={2} gap={16}>
        {/* Add form */}
        <Card>
          <CardTitle>Nowe zadanie</CardTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FormGroup label="Tytuł zadania"><Input value={form.title} onChange={f('title')} placeholder="Co trzeba zrobić?" /></FormGroup>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <FormGroup label="Przypisz do"><Select value={form.assign} onChange={f('assign')} options={ASSIGNEES.map(a => ({ value: a, label: a }))} /></FormGroup>
              <FormGroup label="Termin"><Input type="date" value={form.due} onChange={f('due')} /></FormGroup>
              <FormGroup label="Kategoria"><Select value={form.category} onChange={f('category')} options={CATS.map(c => ({ value: c, label: c }))} /></FormGroup>
              <FormGroup label="Priorytet">
                <Select value={form.prio} onChange={f('prio')} options={[{ value: 'high', label: '🔴 Wysoki' }, { value: 'med', label: '🟡 Średni' }, { value: 'low', label: '⚪ Niski' }]} />
              </FormGroup>
            </div>
            <Btn onClick={handleAdd} style={{ width: '100%', justifyContent: 'center', padding: '10px' }}>+ Dodaj zadanie</Btn>
          </div>
        </Card>

        {/* Progress */}
        <Card>
          <CardTitle>Postęp zadań {pct}%</CardTitle>
          <div style={{ height: 8, background: 'var(--border)', borderRadius: 4, overflow: 'hidden', marginBottom: 20 }}>
            <div style={{ height: '100%', width: `${pct}%`, background: 'var(--teal)', borderRadius: 4, transition: 'width .5s' }} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${filter === c ? 'var(--accent)' : 'var(--border)'}`, background: filter === c ? 'rgba(255,107,53,.1)' : 'transparent', color: filter === c ? 'var(--accent)' : 'var(--muted)', fontSize: 12, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                {c}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>
            {ASSIGNEES.map(a => {
              const cnt = tasks.filter(t => t.assign === a && !t.done).length
              if (cnt === 0) return null
              return <div key={a} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>{a}</span><span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--text)' }}>{cnt} zadań</span></div>
            })}
          </div>
        </Card>
      </Grid>

      <Card style={{ marginTop: 16 }}>
        <CardTitle>Lista zadań ({rows.length})</CardTitle>
        {rows.map(t => (
          <div key={t.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '11px 0', borderBottom: '1px solid var(--border)' }}>
            <button onClick={() => onToggle(t.id)}
              style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${t.done ? 'var(--green)' : 'var(--border)'}`, background: t.done ? 'var(--green)' : 'transparent', cursor: 'pointer', flexShrink: 0, marginTop: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s' }}>
              {t.done && <span style={{ color: '#000', fontSize: 10, fontWeight: 700 }}>✓</span>}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 3, height: 14, background: prioColor(t.prio), borderRadius: 2 }} />
                <span style={{ fontSize: 13, fontWeight: 500, color: t.done ? 'var(--muted)' : 'var(--text)', textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 3, marginLeft: 11 }}>
                {t.assign} · {t.due || 'brak terminu'} · <span style={{ background: 'var(--surface2)', padding: '1px 6px', borderRadius: 4, fontSize: 10 }}>{t.category}</span>
              </div>
            </div>
            <div>{statusBadge(t.done ? 'done' : t.status)}</div>
          </div>
        ))}
        {rows.length === 0 && <div style={{ color: 'var(--muted)', fontSize: 13, padding: '20px 0', textAlign: 'center' }}>Brak zadań</div>}
      </Card>
    </div>
  )
}