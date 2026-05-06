'use client'
import { Card, CardTitle } from '../components/ui'
import type { User } from '../lib/store'

interface Props { users: User[] }

const ROLE_COLORS: Record<string, string> = {
  'Admin': 'rgba(255,107,53,.15)', 'Producent': 'rgba(124,58,237,.15)', 'Reżyser': 'rgba(20,184,166,.15)', 
  'Kierownik Produkcji': 'rgba(245,158,11,.15)', 'Koordynator': 'rgba(34,197,94,.15)', 'Finansowy': 'rgba(59,130,246,.15)',
}

const ROLE_TEXT: Record<string, string> = {
  'Admin': '#FF6B35', 'Producent': '#7C3AED', 'Reżyser': '#14B8A6', 
  'Kierownik Produkcji': '#F59E0B', 'Koordynator': '#22C55E', 'Finansowy': '#3B82F6',
}

const PERMISSIONS = [
  ['Budżet', true, true, false, false, false, true],
  ['Faktury — podgląd', true, true, false, true, true, true],
  ['Faktury — akceptacja', true, true, false, true, false, false],
  ['Cash Flow', true, true, false, true, false, true],
  ['Dziennik produkcji', true, true, true, true, true, false],
  ['Zadania', true, true, true, true, true, true],
  ['Oferty dla klientów', true, true, false, false, false, false],
  ['Czat zespołu', true, true, true, true, true, true],
  ['Zarządzanie użytkownikami', true, false, false, false, false, false],
  ['Import Excel', true, true, false, true, false, true],
]

const ROLES = ['Producent','Reżyser','Kierownik Produkcji','Koordynator','Finansowy']
const AVATARS = ['#FF6B35','#7C3AED','#14B8A6','#F59E0B','#22C55E','#3B82F6']

export default function Users({ users }: Props) {
  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <CardTitle>Zespół projektowy ({users.length} osób)</CardTitle>
        <table className="data-table">
          <thead><tr><th>Imię i nazwisko</th><th>Rola</th><th>Dział</th><th>Email</th><th>Status</th></tr></thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: AVATARS[i % AVATARS.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 11, color: '#fff', flexShrink: 0 }}>
                      {u.name.split(' ').map((n: string) => n[0]).slice(0, 2).join('')}
                    </div>
                    <span style={{ fontWeight: 500 }}>{u.name}</span>
                  </div>
                </td>
                <td>
                  <span style={{ background: ROLE_COLORS[u.role] || 'var(--surface2)', color: ROLE_TEXT[u.role] || 'var(--text)', padding: '3px 9px', borderRadius: 5, fontSize: 11, fontWeight: 500, fontFamily: 'JetBrains Mono, monospace' }}>
                    {u.role}
                  </span>
                </td>
                <td style={{ fontSize: 12, color: 'var(--muted)' }}>{u.dept}</td>
                <td style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }}>{u.email}</td>
                <td><span style={{ background: 'rgba(34,197,94,.15)', color: '#22C55E', padding: '3px 9px', borderRadius: 5, fontSize: 11, fontWeight: 500, fontFamily: 'JetBrains Mono, monospace' }}>Aktywny</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card>
        <CardTitle>Macierz uprawnień</CardTitle>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Moduł</th>
                <th style={{ textAlign: 'center' }}>Admin</th>
                {ROLES.map(r => <th key={r} style={{ textAlign: 'center' }}>{r}</th>)}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map(([mod, ...perms]) => (
                <tr key={String(mod)}>
                  <td style={{ fontWeight: 500 }}>{String(mod)}</td>
                  {perms.map((v, i) => (
                    <td key={i} style={{ textAlign: 'center', fontSize: 16 }}>
                      {v ? <span style={{ color: 'var(--green)' }}>✓</span> : <span style={{ color: 'var(--border)' }}>—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}