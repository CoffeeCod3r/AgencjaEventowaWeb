import { useState, useEffect, useCallback } from 'react'
import Sidebar, { type Section } from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Budget from './pages/Budget'
import Invoices from './pages/Invoices'
import CashFlow from './pages/CashFlow'
import ProductionDiary from './pages/ProductionDiary'
import Tasks from './pages/Tasks'
import Offers from './pages/Offers'
import Chat from './pages/Chat'
import Users from './pages/Users'
import { loadData, performAction, type DB, type InvoiceStatus } from './lib/store'

function App() {
  const [currentSection, setCurrentSection] = useState<Section>('dashboard')
  const [projectId, setProjectId] = useState(0)
  const [data, setData] = useState<DB | null>(null)
  const [pendingInv, setPendingInv] = useState(0)
  const [openTasks, setOpenTasks] = useState(0)

  const refreshData = useCallback(() => {
    const db = loadData(projectId)
    setData(db)
    setPendingInv(db.invoices.filter(i => i.status === 'pending').length)
    setOpenTasks(db.tasks.filter(t => !t.done).length)
  }, [projectId])

  useEffect(() => {
    refreshData()
  }, [refreshData])

  if (!data) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: 'var(--background)', color: 'var(--muted)', fontFamily: 'Inter, sans-serif' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 16 }}>🎬</div>
          <div style={{ fontSize: 16, fontWeight: 500 }}>Ładowanie FilmOps...</div>
        </div>
      </div>
    )
  }

  const handleToggleTask = (id: string) => {
    performAction('toggle_task', { id })
    refreshData()
  }

  const handleAddInvoice = (inv: Omit<import('./lib/store').Invoice, 'id'>) => {
    performAction('add_invoice', inv)
    refreshData()
  }

  const handleInvoiceStatusChange = (id: string, status: InvoiceStatus) => {
    performAction('update_invoice_status', { id, status })
    refreshData()
  }

  const handleAddTask = (task: Omit<import('./lib/store').Task, 'id'>) => {
    performAction('add_task', task)
    refreshData()
  }

  const handleAddDiary = (entry: Omit<import('./lib/store').DiaryEntry, 'id'>) => {
    performAction('add_diary', entry)
    refreshData()
  }

  const handleAddOffer = (offer: Omit<import('./lib/store').Offer, 'id'>) => {
    performAction('add_offer', offer)
    refreshData()
  }

  const handleReviseOffer = (id: string) => {
    performAction('revise_offer', { id })
    refreshData()
  }

  const handleAcceptOffer = (id: string) => {
    performAction('accept_offer', { id })
    refreshData()
  }

  const handleSendChat = (msg: Omit<import('./lib/store').ChatMessage, 'id'>) => {
    performAction('add_chat', msg)
    refreshData()
  }

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard data={data} projectId={projectId} onToggleTask={handleToggleTask} />
      case 'budget':
        return <Budget budget={data.budget} projectId={projectId} />
      case 'invoices':
        return <Invoices invoices={data.invoices} projectId={projectId} onStatusChange={handleInvoiceStatusChange} onAdd={handleAddInvoice} />
      case 'cashflow':
        return <CashFlow />
      case 'diary':
        return <ProductionDiary diary={data.diary} projectId={projectId} onAdd={handleAddDiary} />
      case 'tasks':
        return <Tasks tasks={data.tasks} projectId={projectId} onToggle={handleToggleTask} onAdd={handleAddTask} />
      case 'offers':
        return <Offers offers={data.offers} projectId={projectId} onAdd={handleAddOffer} onRevise={handleReviseOffer} onAccept={handleAcceptOffer} />
      case 'chat':
        return <Chat messages={data.chat} projectId={projectId} onSend={handleSendChat} />
      case 'users':
        return <Users users={data.users} />
      default:
        return null
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--background)', color: 'var(--text)', fontFamily: 'Inter, sans-serif' }}>
      <Sidebar 
        current={currentSection} 
        onNav={setCurrentSection} 
        projectId={projectId} 
        onProjectChange={setProjectId}
        pendingInv={pendingInv}
        openTasks={openTasks}
      />
      <main style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {renderContent()}
        </div>
      </main>
    </div>
  )
}

export default App