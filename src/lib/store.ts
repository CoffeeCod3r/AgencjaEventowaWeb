export type InvoiceStatus = 'pending' | 'accepted' | 'paid' | 'rejected'
export type OfferStatus = 'draft' | 'review' | 'accepted' | 'rejected'
export type TaskPriority = 'high' | 'med' | 'low'
export type TaskStatus = 'new' | 'progress' | 'done'
export type ProjectType = 'film' | 'event' | 'commercial' | 'series'
export type UserRole = 'Admin' | 'Producent' | 'Reżyser' | 'Kierownik Produkcji' | 'Koordynator' | 'Finansowy'

export interface Project {
  id: number
  name: string
  type: ProjectType
  client: string
  budget: number
  spent: number
  progress: number
  startDate: string
  endDate: string
  status: 'active' | 'post' | 'completed' | 'planning'
}

export interface Invoice {
  id: string
  vendor: string
  category: string
  scene: string
  netto: number
  brutto: number
  date: string
  due: string
  status: InvoiceStatus
  projectId: number
  description: string
}

export interface DiaryEntry {
  id: string
  date: string
  scene: string
  location: string
  callTime: string
  wrapTime: string
  weather: string
  crew: number
  text: string
  issues: string
  author: string
  projectId: number
}

export interface Task {
  id: string
  title: string
  assign: string
  due: string
  prio: TaskPriority
  done: boolean
  status: TaskStatus
  category: string
  projectId: number
}

export interface Offer {
  id: string
  title: string
  client: string
  value: number
  rev: number
  status: OfferStatus
  valid: string
  projectId: number
  notes: string
}

export interface User {
  id: string
  name: string
  role: UserRole
  email: string
  dept: string
  active: boolean
}

export interface BudgetLine {
  id: string
  category: string
  subcategory: string
  planned: number
  committed: number
  actual: number
  projectId: number
}

export interface ChatMessage {
  id: string
  author: string
  text: string
  timestamp: string
  projectId: number
}

export interface DB {
  projects: Project[]
  invoices: Invoice[]
  diary: DiaryEntry[]
  tasks: Task[]
  offers: Offer[]
  users: User[]
  budget: BudgetLine[]
  chat: ChatMessage[]
}

const DEFAULT_DB: DB = {
  projects: [
    { id: 0, name: 'Komisarz Rex — Sezon 3', type: 'series', client: 'TVP2', budget: 2800000, spent: 1240000, progress: 44, startDate: '2025-03-01', endDate: '2025-09-30', status: 'active' },
    { id: 1, name: 'Gala Korporacyjna — Samsung', type: 'event', client: 'Samsung Polska', budget: 420000, spent: 180000, progress: 43, startDate: '2025-04-15', endDate: '2025-06-20', status: 'active' },
    { id: 2, name: 'Spot Reklamowy — Żywiec', type: 'commercial', client: 'Żywiec SA', budget: 380000, spent: 380000, progress: 100, startDate: '2025-01-10', endDate: '2025-03-28', status: 'completed' },
  ],
  invoices: [
    { id: 'FV/2025/088', vendor: 'Sowa Catering', category: 'Catering', scene: 'Zdjęcia — Pln. 4', netto: 12400, brutto: 15252, date: '2025-05-01', due: '2025-05-31', status: 'pending', projectId: 0, description: 'Catering ekipy dni 14-18' },
    { id: 'FV/2025/085', vendor: 'FilmTech Rental', category: 'Sprzęt kamerowy', scene: 'Zdjęcia — Pln. 3', netto: 48000, brutto: 59040, date: '2025-04-28', due: '2025-05-28', status: 'pending', projectId: 0, description: 'Wynajem kamery ARRI Alexa + obiektywów' },
    { id: 'FV/2025/081', vendor: 'Studio Dźwięk PRO', category: 'Dźwięk', scene: 'Post-produkcja', netto: 28500, brutto: 35055, date: '2025-04-20', due: '2025-05-20', status: 'pending', projectId: 0, description: 'Nagranie muzyki + montaż dźwięku odcinki 1-3' },
    { id: 'FV/2025/078', vendor: 'Lokacja Mazury Sp.zo.o.', category: 'Lokacja', scene: 'Zdjęcia — Pln. 2', netto: 15000, brutto: 18450, date: '2025-04-10', due: '2025-05-10', status: 'accepted', projectId: 0, description: 'Wynajem posesji — 5 dni zdjęciowych' },
    { id: 'FV/2025/072', vendor: 'FX House Warsaw', category: 'Efekty specjalne', scene: 'Post-produkcja', netto: 74000, brutto: 91020, date: '2025-03-25', due: '2025-04-25', status: 'paid', projectId: 0, description: 'VFX odcinki 1-2 + color grading' },
    { id: 'FV/2025/068', vendor: 'TalentPol Agency', category: 'Obsada', scene: 'Zdjęcia — Pln. 1', netto: 96000, brutto: 118080, date: '2025-03-10', due: '2025-04-10', status: 'paid', projectId: 0, description: 'Honoraria aktorów głównych — odcinki 1-4' },
    { id: 'EV/2025/041', vendor: 'EventLight SA', category: 'Oświetlenie', scene: 'Gala główna', netto: 32000, brutto: 39360, date: '2025-04-22', due: '2025-05-22', status: 'pending', projectId: 1, description: 'Projekt i montaż oświetlenia scenicznego' },
    { id: 'EV/2025/038', vendor: 'SoundMaster', category: 'Nagłośnienie', scene: 'Gala główna', netto: 18500, brutto: 22755, date: '2025-04-18', due: '2025-05-18', status: 'accepted', projectId: 1, description: 'System nagłośnienia + obsługa techniczna' },
  ],
  diary: [
    { id: 'd1', date: '2025-05-04', scene: 'Scena 14 — Komisariat', location: 'Studio Praga, Warszawa', callTime: '07:00', wrapTime: '19:30', weather: 'Słonecznie', crew: 34, text: 'Nakręcono sceny 14A-14F. Główna sekwencja pościgu gotowa. Rex świetnie reagował na komendy.', issues: 'Brak — dzień bez problemów.', author: 'M. Kowalczyk (KP)', projectId: 0 },
    { id: 'd2', date: '2025-05-02', scene: 'Scena 11 — Jezioro', location: 'Mazury — Jezioro Śniardwy', callTime: '06:00', wrapTime: '20:00', weather: 'Pochmurnie, 11°C, wiatr', crew: 41, text: 'Zdjęcia plenerowe sceny 11. Trudne warunki pogodowe wymusiły zmianę kolejności ujęć. Scena łodzi — 3 podejścia.', issues: 'Opóźnienie 1.5h przez wiatr. Nadrobiono zmianą kolejności planów.', author: 'M. Kowalczyk (KP)', projectId: 0 },
    { id: 'd3', date: '2025-04-30', scene: 'Scena 9 — Biuro', location: 'Biurowiec Mordor, Warszawa', callTime: '08:00', wrapTime: '17:00', weather: 'Deszcz', crew: 22, text: 'Dialogi w biurze — sceny 9A-9C. Aktor zastępczy dla Kowalskiego (chory). Przeplan na tydzień 4.', issues: 'Jan Kowalski nieobecny. Przeplanowanie scen z jego udziałem.', author: 'M. Kowalczyk (KP)', projectId: 0 },
  ],
  tasks: [
    { id: 't1', title: 'Potwierdzenie lokacji — Zamek Ogrodzieniec (tydz. 6)', assign: 'Anna Nowak', due: '2025-05-08', prio: 'high', done: false, status: 'new', category: 'Lokacje', projectId: 0 },
    { id: 't2', title: 'Akceptacja FV/2025/085 — FilmTech Rental', assign: 'Piotr Marek', due: '2025-05-06', prio: 'high', done: false, status: 'new', category: 'Faktury', projectId: 0 },
    { id: 't3', title: 'Casting dzieci do sceny 18', assign: 'Katarzyna Wiśniewska', due: '2025-05-10', prio: 'med', done: false, status: 'progress', category: 'Obsada', projectId: 0 },
    { id: 't4', title: 'Zamówienie kostiumów — epizod 5-6', assign: 'Marta Zając', due: '2025-05-12', prio: 'med', done: false, status: 'progress', category: 'Kostiumy', projectId: 0 },
    { id: 't5', title: 'Wysłanie harmonogramu tygodnia 5 do ekipy', assign: 'Anna Nowak', due: '2025-05-07', prio: 'high', done: true, status: 'done', category: 'Produkcja', projectId: 0 },
    { id: 't6', title: 'Rezerwacja hoteli Mazury (ekipa 40 osób)', assign: 'Anna Nowak', due: '2025-05-15', prio: 'low', done: false, status: 'new', category: 'Logistyka', projectId: 0 },
    { id: 't7', title: 'Projekt scenografii — salon główny', assign: 'Tomasz Kowalski', due: '2025-05-09', prio: 'high', done: false, status: 'progress', category: 'Scenografia', projectId: 1 },
    { id: 't8', title: 'Prezentacja flow show Samsung — akceptacja klienta', assign: 'Piotr Marek', due: '2025-05-11', prio: 'high', done: false, status: 'new', category: 'Klient', projectId: 1 },
  ],
  offers: [
    { id: 'OF/001', title: 'Produkcja serialu — Sezon 4', client: 'TVP2', value: 3200000, rev: 2, status: 'review', valid: '2025-06-01', projectId: 0, notes: 'Wersja rozszerzona z dodatkowym odcinkiem finałowym' },
    { id: 'OF/002', title: 'Spot reklamowy 30s + 15s', client: 'Orlen SA', value: 480000, rev: 1, status: 'draft', valid: '2025-06-15', projectId: 0, notes: 'Produkcja na potrzeby kampanii letniej' },
    { id: 'OF/003', title: 'Gala Rocznicowa 20-lecia', client: 'Samsung Polska', value: 520000, rev: 3, status: 'accepted', valid: '2025-05-30', projectId: 1, notes: 'Po negocjacjach — finalna wersja zaakceptowana' },
    { id: 'OF/004', title: 'Konferencja prasowa Q3', client: 'PKN Orlen', value: 85000, rev: 1, status: 'draft', valid: '2025-07-01', projectId: 1, notes: '' },
  ],
  users: [
    { id: 'u1', name: 'Piotr Marek', role: 'Producent', email: 'p.marek@filmops.pl', dept: 'Zarząd', active: true },
    { id: 'u2', name: 'Krzysztof Dąbrowski', role: 'Reżyser', email: 'k.dabrowski@filmops.pl', dept: 'Kreatywny', active: true },
    { id: 'u3', name: 'Anna Nowak', role: 'Kierownik Produkcji', email: 'a.nowak@filmops.pl', dept: 'Produkcja', active: true },
    { id: 'u4', name: 'Marta Zając', role: 'Koordynator', email: 'm.zajac@filmops.pl', dept: 'Produkcja', active: true },
    { id: 'u5', name: 'Katarzyna Wiśniewska', role: 'Koordynator', email: 'k.wisniewska@filmops.pl', dept: 'Obsada', active: true },
    { id: 'u6', name: 'Robert Kaczmarek', role: 'Finansowy', email: 'r.kaczmarek@filmops.pl', dept: 'Finanse', active: true },
  ],
  budget: [
    { id: 'b1', category: 'Obsada', subcategory: 'Aktorzy główni', planned: 480000, committed: 380000, actual: 118080, projectId: 0 },
    { id: 'b2', category: 'Obsada', subcategory: 'Aktorzy epizodyczni', planned: 120000, committed: 60000, actual: 0, projectId: 0 },
    { id: 'b3', category: 'Sprzęt', subcategory: 'Kamera i optyka', planned: 180000, committed: 150000, actual: 59040, projectId: 0 },
    { id: 'b4', category: 'Sprzęt', subcategory: 'Oświetlenie', planned: 80000, committed: 80000, actual: 0, projectId: 0 },
    { id: 'b5', category: 'Lokacje', subcategory: 'Wynajem lokacji', planned: 120000, committed: 90000, actual: 18450, projectId: 0 },
    { id: 'b6', category: 'Lokacje', subcategory: 'Transport ekipy', planned: 60000, committed: 40000, actual: 0, projectId: 0 },
    { id: 'b7', category: 'Post-produkcja', subcategory: 'Montaż i VFX', planned: 320000, committed: 280000, actual: 91020, projectId: 0 },
    { id: 'b8', category: 'Post-produkcja', subcategory: 'Muzyka i dźwięk', planned: 150000, committed: 100000, actual: 35055, projectId: 0 },
    { id: 'b9', category: 'Catering', subcategory: 'Catering ekipy', planned: 80000, committed: 50000, actual: 15252, projectId: 0 },
    { id: 'b10', category: 'Różne', subcategory: 'Rezerwa', planned: 120000, committed: 0, actual: 0, projectId: 0 },
  ],
  chat: [
    { id: 'c1', author: 'Anna Nowak', text: 'Ekipa — przypominam, call time jutro 06:30, nie 07:00. Zmieniamy przez wschód słońca w scenie 15.', timestamp: '2025-05-04T18:22:00', projectId: 0 },
    { id: 'c2', author: 'Krzysztof Dąbrowski', text: 'Sprawdziłem materiał z dzisiaj — scena 14 jest świetna! Rex był absolutnie genialny. To idzie bez poprawek.', timestamp: '2025-05-04T20:15:00', projectId: 0 },
    { id: 'c3', author: 'Piotr Marek', text: 'Dobra wiadomość — TVP zaakceptowało odcinki 1-3. Dostajemy transzę 280 000 PLN w piątek.', timestamp: '2025-05-05T09:10:00', projectId: 0 },
    { id: 'c4', author: 'Marta Zając', text: 'Kostiumy do sceny 18 gotowe. Wiszą w garderobie, proszę sprawdzić przed jutrzejszym dniem.', timestamp: '2025-05-05T10:42:00', projectId: 0 },
  ],
}

const STORAGE_KEY = 'filmops_db'

export function readDB(): DB {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (e) {
    console.error('Failed to read from localStorage:', e)
  }
  return DEFAULT_DB
}

export function writeDB(db: DB) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
  } catch (e) {
    console.error('Failed to write to localStorage:', e)
  }
}

export function resetDB() {
  writeDB(DEFAULT_DB)
}

export function loadData(projectId: number): DB {
  const db = readDB()
  return {
    projects: db.projects,
    invoices: db.invoices.filter(i => i.projectId === projectId),
    diary: db.diary.filter(d => d.projectId === projectId),
    tasks: db.tasks.filter(t => t.projectId === projectId),
    offers: db.offers.filter(o => o.projectId === projectId),
    users: db.users,
    budget: db.budget.filter(b => b.projectId === projectId),
    chat: db.chat.filter(c => c.projectId === projectId),
  }
}

export function performAction(action: string, payload: any) {
  const db = readDB()

  switch (action) {
    case 'add_invoice':
      db.invoices.unshift({ ...payload, id: `FV/${new Date().getFullYear()}/${String(Date.now()).slice(-3)}` })
      break
    case 'update_invoice_status': {
      const inv = db.invoices.find(i => i.id === payload.id)
      if (inv) inv.status = payload.status
      break
    }
    case 'add_task':
      db.tasks.unshift({ ...payload, id: `t${Date.now()}`, done: false, status: 'new' })
      break
    case 'toggle_task': {
      const t = db.tasks.find(t => t.id === payload.id)
      if (t) { t.done = !t.done; t.status = t.done ? 'done' : 'progress' }
      break
    }
    case 'add_diary':
      db.diary.unshift({ ...payload, id: `d${Date.now()}` })
      break
    case 'add_offer':
      db.offers.unshift({ ...payload, id: `OF/${String(Date.now()).slice(-3)}`, rev: 1, status: 'draft' })
      break
    case 'revise_offer': {
      const o = db.offers.find(o => o.id === payload.id)
      if (o) { o.rev++; o.status = 'review' }
      break
    }
    case 'accept_offer': {
      const o = db.offers.find(o => o.id === payload.id)
      if (o) o.status = 'accepted'
      break
    }
    case 'add_chat':
      db.chat.push({ ...payload, id: `c${Date.now()}` })
      break
    default:
      throw new Error('Unknown action')
  }

  writeDB(db)
  return { ok: true }
}