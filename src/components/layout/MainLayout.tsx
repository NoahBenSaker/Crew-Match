import { useState, type ReactNode } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

export default function MainLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  return <div className="app-shell"><Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} /><div className="main-column"><Header onMenuClick={() => setMobileOpen(true)} /><main className="page-content">{children}</main><footer className="app-footer"><span>Made for people who make things.</span><span>© {new Date().getFullYear()} CrewMatch</span></footer></div></div>
}
