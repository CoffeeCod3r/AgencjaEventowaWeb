'use client'
import React from 'react'

export function Card({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, ...style }}>{children}</div>
}

export function CardTitle({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px', fontFamily: 'JetBrains Mono, monospace', marginBottom: 16 }}>{children}</div>
}

export function StatCard({ label, value, sub, accent = 'var(--text)' }: { label: string; value: string | number; sub: string; accent?: string }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px' }}>
      <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px', fontFamily: 'JetBrains Mono, monospace', marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 600, color: accent, fontFamily: 'JetBrains Mono, monospace', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 11, marginTop: 6, color: 'var(--muted)' }}>{sub}</div>
    </div>
  )
}

const BADGE_STYLES: Record<string, React.CSSProperties> = {
  orange: { background: 'rgba(255,107,53,.15)', color: '#FF6B35' },
  purple: { background: 'rgba(124,58,237,.15)', color: '#A78BFA' },
  green:  { background: 'rgba(34,197,94,.15)', color: '#22C55E' },
  red:    { background: 'rgba(239,68,68,.15)', color: '#EF4444' },
  gold:   { background: 'rgba(245,158,11,.15)', color: '#F59E0B' },
  teal:   { background: 'rgba(20,184,166,.15)', color: '#14B8A6' },
  gray:   { background: 'rgba(107,104,128,.15)', color: '#6B6880' },
  blue:   { background: 'rgba(59,130,246,.15)', color: '#60A5FA' },
}

export function Badge({ variant, children }: { variant: keyof typeof BADGE_STYLES; children: React.ReactNode }) {
  return (
    <span style={{ ...BADGE_STYLES[variant], display: 'inline-flex', alignItems: 'center', padding: '3px 9px', borderRadius: 5, fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap', fontFamily: 'JetBrains Mono, monospace' }}>
      {children}
    </span>
  )
}

export function statusBadge(s: string) {
  const map: Record<string, { v: keyof typeof BADGE_STYLES; l: string }> = {
    pending: { v: 'gold', l: 'Do akceptacji' }, accepted: { v: 'teal', l: 'Zaakceptowana' },
    paid: { v: 'green', l: 'Opłacona' }, rejected: { v: 'red', l: 'Odrzucona' },
    review: { v: 'gold', l: 'W rewizji' }, draft: { v: 'gray', l: 'Szkic' },
    new: { v: 'blue', l: 'Nowe' }, progress: { v: 'gold', l: 'W trakcie' },
    done: { v: 'green', l: 'Ukończone' }, high: { v: 'red', l: 'Wysoki' },
    med: { v: 'gold', l: 'Średni' }, low: { v: 'gray', l: 'Niski' },
    active: { v: 'green', l: 'Aktywny' }, post: { v: 'purple', l: 'Post-prod.' },
    completed: { v: 'teal', l: 'Ukończony' }, planning: { v: 'blue', l: 'Planowanie' },
    film: { v: 'purple', l: 'Serial/Film' }, event: { v: 'orange', l: 'Event' },
    commercial: { v: 'teal', l: 'Reklama' }, series: { v: 'purple', l: 'Serial' },
  }
  const m = map[s] ?? { v: 'gray' as const, l: s }
  return <Badge variant={m.v}>{m.l}</Badge>
}

export function ProgressBar({ pct, color = 'var(--accent)' }: { pct: number; color?: string }) {
  return (
    <div style={{ height: 5, background: 'var(--border)', borderRadius: 3, overflow: 'hidden', marginTop: 8 }}>
      <div style={{ height: '100%', width: `${Math.min(pct, 100)}%`, background: color, borderRadius: 3, transition: 'width .5s' }} />
    </div>
  )
}

export function Btn({ children, onClick, variant = 'primary', size = 'md', disabled = false, style = {} }: {
  children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'ghost' | 'success' | 'danger' | 'purple'; size?: 'sm' | 'md'; disabled?: boolean; style?: React.CSSProperties
}) {
  const v = { primary: { background: 'var(--accent)', color: '#fff', border: 'none' }, ghost: { background: 'transparent', color: 'var(--muted)', border: '1px solid var(--border)' }, success: { background: 'rgba(34,197,94,.2)', color: '#22C55E', border: '1px solid rgba(34,197,94,.3)' }, danger: { background: 'rgba(239,68,68,.2)', color: '#EF4444', border: '1px solid rgba(239,68,68,.3)' }, purple: { background: 'rgba(124,58,237,.2)', color: '#A78BFA', border: '1px solid rgba(124,58,237,.3)' } }
  const s = { sm: { padding: '4px 10px', fontSize: 11 }, md: { padding: '7px 14px', fontSize: 13 } }
  return <button onClick={onClick} disabled={disabled} style={{ ...v[variant], ...s[size], display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 7, fontFamily: 'Inter, sans-serif', fontWeight: 500, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, whiteSpace: 'nowrap', ...style }}>{children}</button>
}

export function Input({ value, onChange, placeholder, type = 'text', style = {} }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string; style?: React.CSSProperties }) {
  return <input type={type} value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)} style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 7, fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'var(--text)', background: 'var(--surface2)', outline: 'none', width: '100%', ...style }} />
}

export function Textarea({ value, onChange, placeholder, rows = 3 }: { value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return <textarea value={value} placeholder={placeholder} rows={rows} onChange={e => onChange(e.target.value)} style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 7, fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'var(--text)', background: 'var(--surface2)', outline: 'none', width: '100%', resize: 'vertical' }} />
}

export function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return <select value={value} onChange={e => onChange(e.target.value)} style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 7, fontFamily: 'Inter, sans-serif', fontSize: 13, cursor: 'pointer', outline: 'none', background: 'var(--surface2)', color: 'var(--text)', width: '100%' }}>{options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
}

export function FormGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><label style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px' }}>{label}</label>{children}</div>
}

export function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 28, width: wide ? 720 : 560, maxWidth: 'calc(100vw - 32px)', maxHeight: '88vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)' }}>{title}</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, color: 'var(--muted)', cursor: 'pointer' }}>×</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (t: string) => void }) {
  return (
    <div style={{ display: 'flex', gap: 2, borderBottom: '1px solid var(--border)', marginBottom: 20 }}>
      {tabs.map(t => <button key={t} onClick={() => onChange(t)} style={{ padding: '8px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer', border: 'none', background: 'transparent', color: active === t ? 'var(--accent)' : 'var(--muted)', borderBottom: active === t ? '2px solid var(--accent)' : '2px solid transparent', marginBottom: -1, fontFamily: 'Inter, sans-serif', transition: 'color .15s' }}>{t}</button>)}
    </div>
  )
}

export function Grid({ cols = 2, gap = 16, children }: { cols?: number; gap?: number; children: React.ReactNode }) {
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols},1fr)`, gap }}>{children}</div>
}

export function fmt(n: number) { return new Intl.NumberFormat('pl-PL').format(Math.round(n)) }

export function Divider() { return <div style={{ height: 1, background: 'var(--border)', margin: '16px 0' }} /> }