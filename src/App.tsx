import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Discover from './pages/Discover'
import CreateProject from './pages/CreateProject'
import AITeamBuilder from './pages/AITeamBuilder'
import FindTeammates from './pages/FindTeammates'
import MyTeam from './pages/MyTeam'
import FreelanceTasks from './pages/FreelanceTasks'
import Workspace from './pages/Workspace'
import MeetMyTeam from './pages/MeetMyTeam'
import Services from './pages/Services'
import Opportunities from './pages/Opportunities'
import Profile from './pages/Profile'
import Auth from './pages/Auth'
import { AppProvider } from './context/AppContext'
import { useApp } from './context/AppContext'

function ProtectedLayout() {
  const { isAuthenticated } = useApp()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <MainLayout><Outlet /></MainLayout>
}

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/signup" element={<Auth />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/create-project" element={<CreateProject />} />
          <Route path="/ai-team-builder" element={<AITeamBuilder />} />
          <Route path="/find-teammates" element={<FindTeammates />} />
          <Route path="/my-team" element={<MyTeam />} />
          <Route path="/freelance-tasks" element={<FreelanceTasks />} />
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/meet-my-team" element={<MeetMyTeam />} />
          <Route path="/services" element={<Services />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  )
}
