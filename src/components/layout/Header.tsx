import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Bell, ChevronDown, Menu, Search, Settings2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const { currentUser } = useApp()
  const navigate = useNavigate()
  const searchInput = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
        searchInput.current?.focus()
      }
    }

    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = query.trim()
    setSearchOpen(false)
    navigate(value ? `/discover?query=${encodeURIComponent(value)}` : '/discover')
  }

  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" onClick={onMenuClick} aria-label="Open navigation"><Menu size={20} /></button>
      <div className="breadcrumb"><span>My workspace</span><span className="breadcrumb-slash">/</span><strong>Good morning, {currentUser.name.split(' ')[0]} <span className="wave">✦</span></strong></div>
      <div className="topbar-actions"><form className={`search-box topbar-search ${searchOpen ? 'search-box-open' : ''}`} onSubmit={search}><button type="button" className="header-search-toggle" aria-label="Open search" onClick={() => { setSearchOpen(true); searchInput.current?.focus() }}><Search size={16} /></button><input ref={searchInput} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search anything..." aria-label="Search" /><kbd>Ctrl K</kbd></form><Link to="/my-team" className="icon-button notification-button" aria-label="Open team notifications"><Bell size={18} /><i /></Link><span className="topbar-divider" /><Link to="/profile" className="header-user"><span className="avatar avatar-me"><span>{currentUser.avatar}</span></span><ChevronDown size={14} /></Link><button className="icon-button settings-button" aria-label="Profile settings" onClick={() => navigate('/profile')}><Settings2 size={18} /></button></div>
    </header>
  )
}
