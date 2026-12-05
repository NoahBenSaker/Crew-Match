import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Compass, LayoutDashboard, Users, FolderKanban, WandSparkles, UserRoundSearch, BriefcaseBusiness, PanelsTopLeft, Handshake, Sparkles, CircleDollarSign, ChevronLeft, ChevronRight, LogOut, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const navigation = [
  { label: 'Overview', items: [{ label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard }, { label: 'Discover', path: '/discover', icon: Compass }] },
  { label: 'Your space', items: [{ label: 'Create a project', path: '/create-project', icon: FolderKanban }, { label: 'AI team builder', path: '/ai-team-builder', icon: WandSparkles }, { label: 'Find teammates', path: '/find-teammates', icon: UserRoundSearch }, { label: 'My team', path: '/my-team', icon: Users }, { label: 'Workspace', path: '/workspace', icon: PanelsTopLeft }] },
  { label: 'Explore more', items: [{ label: 'Freelance tasks', path: '/freelance-tasks', icon: BriefcaseBusiness }, { label: 'Meet my team', path: '/meet-my-team', icon: Handshake }, { label: 'Services', path: '/services', icon: Sparkles }, { label: 'Opportunities', path: '/opportunities', icon: CircleDollarSign }] },
]

export default function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const { currentUser, signOut } = useApp()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [inviteStatus, setInviteStatus] = useState('')
  const [inviteCardVisible, setInviteCardVisible] = useState(true)

  async function copyInviteLink() {
    try {
      await navigator.clipboard.writeText(window.location.origin)
      setInviteStatus('Link copied!')
    } catch {
      setInviteStatus('Copy unavailable in this browser.')
    }
  }

  function handleSignOut() {
    signOut()
    onClose()
    navigate('/')
  }

  return (
    <>
      {mobileOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${mobileOpen ? 'sidebar-mobile-open' : ''}`}>
        <div className="brand-row"><Link to="/dashboard" className="brand" onClick={onClose}><img src="/logo.svg" alt="" /><span>Crew<span className="brand-match">Match</span></span></Link><button className="mobile-close icon-button" onClick={onClose} aria-label="Close navigation"><X size={19} /></button></div>
        <div className="workspace-switch"><div className="workspace-icon">S</div><div className="workspace-label"><strong>Stanford Studio</strong><span>Student workspace</span></div><ChevronRight size={15} /></div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((group) => <div className="nav-group" key={group.label}><span className="nav-label">{group.label}</span>{group.items.map(({ label, path, icon: Icon }) => <NavLink key={path} to={path} end={path === '/dashboard'} title={collapsed ? label : undefined} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{label === 'AI team builder' && <span className="nav-new">NEW</span>}</NavLink>)}</div>)}
        </nav>
        <div className="sidebar-bottom">{inviteCardVisible && <div className="invite-card"><button type="button" className="invite-dismiss" onClick={() => setInviteCardVisible(false)} aria-label="Dismiss invite card" title="Dismiss"><X size={14} /></button><div className="invite-icon"><Sparkles size={16} /></div><strong>Good things grow together.</strong><p>Invite a friend and build your next big idea.</p><button type="button" onClick={copyInviteLink}>{inviteStatus || 'Invite a friend'} <ChevronRight size={14} /></button></div>}<div className="sidebar-profile-row"><NavLink to="/profile" onClick={onClose} className={({ isActive }) => `profile-link ${isActive ? 'nav-link-active' : ''}`}><div className="avatar avatar-me"><span>{currentUser.avatar}</span></div><div className="profile-summary"><strong>{currentUser.name}</strong><span>{currentUser.school}</span></div></NavLink><button type="button" onClick={handleSignOut} className="profile-more" aria-label="Sign out" title="Sign out"><LogOut size={15} /></button></div></div>
        <button className="collapse-toggle" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>{collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}</button>
      </aside>
    </>
  )
}
