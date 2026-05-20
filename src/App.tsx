import { Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import { AppLayout } from './layouts/AppLayout'
import { AiPlannerPage } from './pages/AiPlannerPage'
import { BudgetPage } from './pages/BudgetPage'
import { CustomerDashboard } from './pages/dashboards/CustomerDashboard'
import { AdminDashboard } from './pages/dashboards/AdminDashboard'
import { VendorDashboard } from './pages/dashboards/VendorDashboard'
import { EventsPage } from './pages/EventsPage'
import { GuestsPage } from './pages/GuestsPage'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { MarketplacePage } from './pages/MarketplacePage'
import { useAppSelector } from './hooks/redux'

function RoleDashboard() {
  const role = useAppSelector((state) => state.auth.user?.role)
  if (role === 'admin') return <AdminDashboard />
  if (role === 'vendor') return <VendorDashboard />
  return <CustomerDashboard />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<RoleDashboard />} />
          <Route path="/vendors" element={<MarketplacePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/guests" element={<GuestsPage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/ai-planner" element={<AiPlannerPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
