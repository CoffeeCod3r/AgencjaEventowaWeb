'use client'
import { LayoutDashboard, FileText, TrendingUp, BookOpen, CheckSquare, MessageSquare, Users, Star, DollarSign, Clapperboard } from 'lucide-react'

export type Section = 'dashboard' | 'budget' | 'invoices' | 'cashflow' | 'diary' | 'tasks' | 'offers' | 'chat' | 'users'

interface Props { current: Section; onNav: (s: Section) => void; projectId: number; onProjectChange: (id: number) => void; pendingInv: number; openTasks: number }

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'Przegląd' },
  { id: 'budget',    label: 'Budżet',    icon: DollarSign,      group: 'Finanse' },
  { id: 'invoices',  label: 'Faktury',   icon: FileText,         badge: 'inv' },
  { id: 'cashflow',  label: 'Cash Flow', icon: TrendingUp },
  { id: 'diary',     label: 'Dziennik Produkcji', icon: BookOpen, group: 'Produkcja' },
  { id: 'tasks',     label: 'Zadania',   icon: CheckSquare,      badge: 'tasks' },
  { id: 'offers',    label: 'Oferty',    icon: Star },
  { id: 'chat',      label: 'Czat Zespołu', icon: MessageSquare },
  { id: 'users',     label: 'Zespół',    icon: Users,            group: 'Administracja' },
] as const

const PROJECTS = [
  { id: 0, label: '🎬 Komisarz Rex — Sezon 3' },
  { id: 1, label: '🎪 Gala Korporacyjna — Samsung' },
  { id: 2, label: '📺 Spot Reklamowy — Żywiec' },
]

export default function Sidebar({ current, onNav, projectId, onProjectChange, pendingInv, openTasks }: Props) {
  return (
    <aside style={{ width: 230, background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', flexShrink: 0, height: '100vh' }}>
      <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, background: 'var(--accent)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Clapperboard size={17} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', lineHeight: 1.2 }}>FilmOps</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace', letterSpacing: 1 }}>PRODUKCJA v1.0</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto' }}>
        {(NAV as readonly { id: string; label: string; icon: React.FC<{ size?: number }>; group?: string; badge?: string }[]).map((item, idx) => {
          const Icon = item.icon
          const prevGroup = idx > 0 ? (NAV as any)[idx - 1].group : null
          const showGroup = item.group && item.group !== prevGroup
          const isActive = current === item.id
          const badge = item.badge === 'inv' ? pendingInv : item.badge === 'tasks' ? openTasks : 0

          return (
            <div key={item.id}>
              {showGroup && <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 1.5, textTransform: 'uppercase', padding: '14px 10px 5px', fontFamily: 'JetBrains Mono, monospace' }}>{item.group}</div>}
              <button onClick={() => onNav(item.id as Section)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '8px 10px', borderRadius: 7, border: 'none', cursor: 'pointer', background: isActive ? 'rgba(255,107,53,.12)' : 'transparent', color: isActive ? 'var(--accent)' : 'var(--muted)', fontSize: 13, fontWeight: 500, marginBottom: 1, fontFamily: 'Inter, sans-serif', transition: 'all .15s' }}
                onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'var(--surface2)' }}
                onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
              >
                <Icon size={15} />
                <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
                {badge > 0 && <span style={{ background: 'var(--accent)', color: '#fff', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', padding: '1px 6px', borderRadius: 10 }}>{badge}</span>}
              </button>
            </div>
          )
        })}
      </nav>

      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1, fontFamily: 'JetBrains Mono, monospace', marginBottom: 8 }}>Projekt</div>
        <select value={projectId} onChange={e => onProjectChange(Number(e.target.value))}
          style={{ width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)', padding: '7px 10px', borderRadius: 7, fontSize: 12, fontFamily: 'Inter, sans-serif', cursor: 'pointer', outline: 'none' }}>
          {PROJECTS.map(p => <option key={p.id} value={p.id} style={{ background: 'var(--surface)' }}>{p.label}</option>)}
        </select>
      </div>
    </aside>
  )
}