import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Bell, Building2, Check, FileText, FolderOpen, MapPin, Plus, Send, Settings2, Video, Wifi } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { useApp } from '../context/AppContext'

const tabs = ['Overview', 'Activity', 'Files']
const collaborationModes = [
  { label: 'Remote', icon: Wifi, description: 'Async-first updates, shared tasks, and files for teammates anywhere.' },
  { label: 'In-person', icon: MapPin, description: 'Meet on campus and coordinate shared spaces with your crew.' },
  { label: 'Hybrid', icon: Building2, description: 'Combine campus meetups with flexible work between check-ins.' },
] as const
const initialTasks = [
  { id: '1', label: 'Confirm the first three campus locations', done: true, owner: 'Sofia' },
  { id: '2', label: 'Connect the map view to live building data', done: true, owner: 'Marcus' },
  { id: '3', label: 'Test the wayfinding flow with five students', done: false, owner: 'Jordan' },
]
const activityItems = [
  { initials: 'SC', tone: 'activity-violet', name: 'Sofia Chen', text: 'shared a new round of map screens', time: '18 min ago' },
  { initials: 'MJ', tone: 'activity-blue', name: 'Marcus Johnson', text: 'checked off “Set up the project repo”', time: '1 hour ago' },
  { initials: 'JD', tone: 'activity-peach', name: 'Jordan Davis', text: 'added a note to the project brief', time: 'Yesterday' },
]
const files = [
  { name: 'Campus Compass · Project brief', detail: 'Updated by Jordan · Yesterday', icon: FileText, tone: 'metric-violet' },
  { name: 'Wayfinding user interviews', detail: '6 pages · Updated Monday', icon: FileText, tone: 'metric-green' },
  { name: 'Early map explorations', detail: 'Figma link · Updated Oct 18', icon: FolderOpen, tone: 'metric-orange' },
]

export default function Workspace() {
  const { currentUser, students } = useApp()
  const navigate = useNavigate()
  const fileInput = useRef<HTMLInputElement>(null)
  const messageInput = useRef<HTMLInputElement>(null)
  const [activeTab, setActiveTab] = useState('Overview')
  const [tasksState, setTasksState] = useState(initialTasks)
  const [taskDraft, setTaskDraft] = useState('')
  const [showTaskModal, setShowTaskModal] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<(typeof files)[number][]>([])
  const [showSettings, setShowSettings] = useState(false)
  const [toolNotice, setToolNotice] = useState('')
  const [message, setMessage] = useState('')
  const [sentMessages, setSentMessages] = useState<string[]>([])
  const [collaborationMode, setCollaborationMode] = useState<(typeof collaborationModes)[number]['label']>('Hybrid')
  const [projectName, setProjectName] = useState('Campus Compass')
  const [demoDate, setDemoDate] = useState('2026-12-11')
  const [projectNameDraft, setProjectNameDraft] = useState(projectName)
  const [demoDateDraft, setDemoDateDraft] = useState(demoDate)
  const allFiles = [...files, ...uploadedFiles]
  const completedTasks = tasksState.filter((task) => task.done).length
  const progress = tasksState.length ? Math.round((completedTasks / tasksState.length) * 100) : 0
  const demoDateLabel = new Date(`${demoDate}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  const activeMode = collaborationModes.find((mode) => mode.label === collaborationMode) ?? collaborationModes[2]

  function toggleTask(id: string) {
    setTasksState((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task))
  }

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const label = taskDraft.trim()
    if (!label) return
    setTasksState((current) => [...current, { id: crypto.randomUUID(), label, done: false, owner: currentUser.name.split(' ')[0] }])
    setTaskDraft('')
    setShowTaskModal(false)
  }

  function addFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    setUploadedFiles((current) => [...current, {
      name: file.name,
      detail: 'Added to this demo session',
      icon: FileText,
      tone: 'metric-orange',
    }])
    setToolNotice(`${file.name} was added to this demo workspace.`)
    event.target.value = ''
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = message.trim()
    if (!trimmed) return
    setSentMessages((current) => [...current, trimmed])
    setMessage('')
    setToolNotice('Your message was added to the team chat.')
  }

  return (
    <>
      <div className="page-heading workspace-page-heading"><div className="eyebrow">YOUR SHARED SPACE</div><h1>Make it happen, <span>together.</span></h1><p>One calm place to keep the good work moving.</p></div>
      <section className="workspace-hero">
        <div className="workspace-hero-top"><Badge tone="green"><span className="live-dot" /> ACTIVE PROJECT</Badge><button className="icon-button workspace-settings" aria-label="Project settings" onClick={() => { setProjectNameDraft(projectName); setDemoDateDraft(demoDate); setShowSettings(true) }}><Settings2 size={17} /></button></div>
        <div className="workspace-hero-main"><div><span className="eyebrow">YOUR TEAM’S CURRENT BIG IDEA</span><h2>{projectName}</h2><p>A friendlier way to find your place on campus.</p><div className="workspace-hero-tags"><span>EdTech</span><span>Student life</span><span>Since Oct 12</span></div></div><div className="workspace-progress"><div className="progress-ring" role="progressbar" aria-label="Task completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><strong>{progress}%</strong><span>complete</span></div><div className="workspace-progress-bar"><span style={{ width: `${progress}%` }} /></div><span>{completedTasks} of {tasksState.length} tasks · demo {demoDateLabel}</span></div></div>
        <div className="workspace-team-bar"><div className="workspace-avatars">{students.slice(0, 3).map((student) => <div className={`avatar avatar-${student.id}`} key={student.id} title={student.name}><span>{student.avatar}</span></div>)}<div className="avatar avatar-me"><span>{currentUser.avatar}</span></div></div><span>4 curious minds, building together</span><button onClick={() => navigate('/find-teammates')}>Invite someone <Plus size={13} /></button></div>
      </section>
      <section className="collaboration-mode-panel content-panel" aria-labelledby="collaboration-mode-title">
        <div className="collaboration-mode-header"><div><h2 id="collaboration-mode-title">How your crew works</h2><p>Choose the rhythm that fits this team.</p></div><Badge tone="purple">{collaborationMode}</Badge></div>
        <div className="collaboration-mode-options">{collaborationModes.map(({ label, icon: Icon }) => <button key={label} type="button" aria-pressed={collaborationMode === label} className={`collaboration-mode-option ${collaborationMode === label ? 'collaboration-mode-active' : ''}`} onClick={() => { setCollaborationMode(label); setToolNotice(`${label} collaboration selected for this demo workspace.`) }}><Icon size={16} /><span>{label}</span>{collaborationMode === label && <Check size={14} />}</button>)}</div>
        <p className="collaboration-mode-description"><activeMode.icon size={14} />{activeMode.description}</p>
      </section>
      <nav className="workspace-tabs" aria-label="Workspace sections">{tabs.map((tab) => <button key={tab} onClick={() => setActiveTab(tab)} className={activeTab === tab ? 'workspace-tab-active' : ''}>{tab}{tab === 'Activity' && <span>3</span>}</button>)}</nav>
      {activeTab === 'Overview' && <div className="workspace-content-grid">
        <section className="content-panel workspace-tasks-panel"><div className="section-heading"><div><h2>Next little steps</h2><p>{completedTasks} of {tasksState.length} steps done · {tasksState.length - completedTasks} still in motion.</p></div></div><div className="workspace-checklist">{tasksState.map((task) => <label className={`checklist-row ${task.done ? 'checklist-done' : ''}`} key={task.id}><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /><span className="custom-check"><Check size={12} /></span><span className="checklist-label">{task.label}</span><small>{task.owner}</small></label>)}</div><button className="workspace-inline-action" onClick={() => setShowTaskModal(true)}><Plus size={14} /> Add a next step</button></section>
        <section className="content-panel workspace-chat-panel"><div className="section-heading"><div><h2>A note from your crew</h2><p>Team chat · 3 unread</p></div></div><div className="workspace-chat-bubble"><span className="avatar avatar-1">SC</span><div><strong>Sofia Chen <small>10:42 am</small></strong><p>That first round of map screens is ready! I tried a calmer, more welcoming direction. Would love a gut check when you have a minute ✨</p><button onClick={() => messageInput.current?.focus()}>Reply <ArrowRight size={12} /></button></div></div>{sentMessages.map((sentMessage, index) => <div className="workspace-sent-message" key={`${index}-${sentMessage}`}>{sentMessage}<small>{currentUser.name} · just now</small></div>)}<form className="workspace-message-form" onSubmit={sendMessage}><input ref={messageInput} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Say something kind..." aria-label="Team chat message" /><button aria-label="Send message" type="submit"><Send size={15} /></button></form></section>
        <section className="content-panel workspace-files-panel"><div className="section-heading"><div><h2>Project files</h2><p>Everything you’ve made so far.</p></div><button onClick={() => setActiveTab('Files')} className="text-link">See all <ArrowUpRight size={13} /></button></div>{allFiles.slice(0, 2).map(({ name, detail, icon: Icon, tone }) => <button className="workspace-file-row" key={name} onClick={() => setToolNotice(`${name} is available in the Files tab.`)}><span className={`metric-icon ${tone}`}><Icon size={16} /></span><span><strong>{name}</strong><small>{detail}</small></span><ArrowUpRight size={14} /></button>)}</section>
        <aside className="workspace-next-meeting"><span className="next-date"><strong>11</strong>DEC</span><div><span className="eyebrow">UP NEXT · FRIDAY, 3:30 PM</span><h3>Campus Compass weekly sync</h3><p>Good ideas, no pressure. Bring a coffee.</p></div><button aria-label="Open demo meeting room" onClick={() => setToolNotice('Demo meeting room is ready. No external call was started.')}><Video size={16} /></button></aside>
      </div>}
      {activeTab === 'Activity' && <section className="content-panel workspace-tab-panel"><div className="section-heading"><div><h2>The little things getting done</h2><p>Recent project activity from your team.</p></div></div>{activityItems.map((item) => <div className="activity-item workspace-activity-item" key={item.name}><div className={`activity-avatar ${item.tone}`}>{item.initials}</div><div className="activity-copy"><p><strong>{item.name}</strong> {item.text}</p><small>{item.time}</small></div></div>)}</section>}
      {activeTab === 'Files' && <section className="content-panel workspace-tab-panel"><div className="section-heading"><div><h2>A home for everything</h2><p>Briefs, research, early sketches, and all the in-between.</p></div><Button variant="secondary" onClick={() => fileInput.current?.click()}><Plus size={14} /> Add file</Button><input ref={fileInput} type="file" className="visually-hidden" onChange={addFile} aria-label="Choose a workspace file" /></div>{allFiles.map(({ name, detail, icon: Icon, tone }) => <button className="workspace-file-row" key={name} onClick={() => setToolNotice(`${name} is part of this demo workspace.`)}><span className={`metric-icon ${tone}`}><Icon size={16} /></span><span><strong>{name}</strong><small>{detail}</small></span><ArrowUpRight size={14} /></button>)}</section>}
      {toolNotice && <button className="workspace-toast" role="status" onClick={() => setToolNotice('')}><Bell size={14} />{toolNotice}<span>×</span></button>}
      <Modal open={showTaskModal} onClose={() => setShowTaskModal(false)} title="Add a next step"><form onSubmit={addTask}><label className="form-label">What needs doing?<input autoFocus value={taskDraft} onChange={(event) => setTaskDraft(event.target.value)} maxLength={100} required placeholder="e.g. Share the first prototype" /></label><div className="form-actions"><button type="button" className="button button-ghost" onClick={() => setShowTaskModal(false)}>Cancel</button><Button type="submit"><Plus size={14} /> Add task</Button></div></form></Modal>
      <Modal open={showSettings} onClose={() => setShowSettings(false)} title="Project settings"><p className="workspace-modal-copy">A few details about the shared space.</p><label className="form-label">Project name<input value={projectNameDraft} onChange={(event) => setProjectNameDraft(event.target.value)} /></label><label className="form-label">Demo date<input type="date" value={demoDateDraft} onChange={(event) => setDemoDateDraft(event.target.value)} /></label><div className="form-actions"><button className="button button-ghost" onClick={() => setShowSettings(false)}>Cancel</button><Button onClick={() => { setProjectName(projectNameDraft.trim() || projectName); setDemoDate(demoDateDraft); setShowSettings(false); setToolNotice('Project settings saved for this demo session.') }}>Save changes</Button></div></Modal>
    </>
  )
}
