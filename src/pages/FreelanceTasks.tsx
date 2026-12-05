import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Bookmark, Check, Clock3, DollarSign, MapPin, Search, Users } from 'lucide-react'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

interface FreelanceTask {
  id: string
  title: string
  category: string
  budget: string
  duration: string
  location: string
  client: string
  description: string
  skills: string[]
  applicants: number
  posted: string
  featured?: boolean
}

const tasks: FreelanceTask[] = [
  { id: '1', title: 'Give a climate app a landing page that feels alive', category: 'Design', budget: '$180–250', duration: '3–5 days', location: 'Remote', client: 'Greenroom Studio', description: 'We’re looking for a thoughtful designer to shape a welcoming landing page for a student-built climate app. You’ll work directly with the founders and have room to bring your own point of view.', skills: ['Figma', 'Web design', 'Visual storytelling'], applicants: 4, posted: '2 hours ago', featured: true },
  { id: '2', title: 'Turn campus research into an interactive story', category: 'Development', budget: '$240–320', duration: '1 week', location: 'Hybrid · Stanford', client: 'Campus Futures Lab', description: 'Help a campus research group make their latest findings easy to explore with a clean data visualization and a small set of interactive charts.', skills: ['D3.js', 'React', 'Data visualization'], applicants: 6, posted: '5 hours ago' },
  { id: '3', title: 'Find the right words for a student startup launch', category: 'Writing', budget: '$120–180', duration: '2–3 days', location: 'Remote', client: 'First Draft', description: 'A small student team has a product they love and needs a writer to help explain it. Shape a concise launch story, landing-page copy, and a few social posts.', skills: ['Copywriting', 'Brand voice', 'Storytelling'], applicants: 3, posted: 'Yesterday' },
  { id: '4', title: 'Map what students actually need from advising', category: 'Research', budget: '$200–280', duration: '1 week', location: 'On campus', client: 'Open Door Initiative', description: 'Plan and run a handful of short student interviews, then turn the themes into a clear, useful research readout for the team.', skills: ['Interviewing', 'Synthesis', 'Service design'], applicants: 8, posted: 'Yesterday' },
  { id: '5', title: 'Make a tiny brand kit for a big-hearted idea', category: 'Design', budget: '$150–220', duration: '4 days', location: 'Remote', client: 'Little Good Things', description: 'Create a flexible starter identity for a student nonprofit, including a wordmark direction, color palette, and a few practical social templates.', skills: ['Brand identity', 'Illustration', 'Figma'], applicants: 2, posted: '2 days ago' },
  { id: '6', title: 'Build a simple waitlist and onboarding flow', category: 'Development', budget: '$300–400', duration: '1–2 weeks', location: 'Flexible', client: 'Study Buddy AI', description: 'Help a small learning-tools team get an early pilot ready with a polished signup flow and a lightweight onboarding experience.', skills: ['TypeScript', 'React', 'Product thinking'], applicants: 5, posted: '2 days ago' },
]

const categories = ['All tasks', 'Design', 'Development', 'Writing', 'Research']

export default function FreelanceTasks() {
  const [category, setCategory] = useState('All tasks')
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [applied, setApplied] = useState<string[]>([])
  const [selectedTask, setSelectedTask] = useState<FreelanceTask | null>(null)

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesCategory = category === 'All tasks' || task.category === category
    const searchable = `${task.title} ${task.category} ${task.client} ${task.skills.join(' ')}`.toLowerCase()
    return matchesCategory && searchable.includes(query.toLowerCase())
  }), [category, query])
  const toggleSaved = (id: string) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])

  return (
    <>
      <div className="page-heading"><div className="eyebrow">GOOD WORK, GOOD PEOPLE</div><h1>A little paid work.<br /><span>A lot of momentum.</span></h1><p>Pick up a real project, meet a student founder, and get paid for the skills you’re already growing.</p></div>
      <section className="freelance-summary">
        <div><span className="metric-icon metric-green"><DollarSign size={17} /></span><div><strong>$180–400</strong><span>Typical project budget</span></div></div>
        <div><span className="metric-icon metric-violet"><Clock3 size={17} /></span><div><strong>2 days–2 weeks</strong><span>Flexible student-friendly timelines</span></div></div>
        <div><span className="metric-icon metric-orange"><Users size={17} /></span><div><strong>12 new</strong><span>Opportunities this week</span></div></div>
      </section>
      <div className="freelance-toolbar">
        <label className="search-box page-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks, skills, or teams..." /></label>
      </div>
      <div className="filter-pills">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`filter-pill ${category === item ? 'filter-pill-active' : ''}`}>{item}</button>)}</div>
      <div className="freelance-results-heading"><div><h2>Good work, ready for you</h2><p>{visibleTasks.length} projects · thoughtful teams · fair pay</p></div><span>{saved.length} saved</span></div>
      {visibleTasks.length ? <div className="freelance-task-grid">{visibleTasks.map((task) => <article className={`freelance-card ${task.featured ? 'freelance-card-featured' : ''}`} key={task.id}>
        <div className="freelance-card-top"><Badge tone={task.category === 'Design' ? 'purple' : task.category === 'Development' ? 'green' : 'orange'}>{task.category}</Badge>{task.featured && <span className="featured-label">GOOD FIT FOR YOU</span>}<button className={`icon-button save-task ${saved.includes(task.id) ? 'is-saved' : ''}`} aria-label={saved.includes(task.id) ? 'Remove saved task' : 'Save task'} onClick={() => toggleSaved(task.id)}><Bookmark size={16} fill={saved.includes(task.id) ? 'currentColor' : 'none'} /></button></div>
        <p className="task-client">{task.client} <span>·</span> {task.posted}</p>
        <h3>{task.title}</h3>
        <div className="task-detail-meta"><span><DollarSign size={13} />{task.budget}</span><span><Clock3 size={13} />{task.duration}</span><span><MapPin size={13} />{task.location}</span></div>
        <div className="task-skill-tags">{task.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        <div className="freelance-card-footer"><span><Users size={13} />{task.applicants} interested</span><button onClick={() => setSelectedTask(task)}>View task <ArrowUpRight size={14} /></button></div>
      </article>)}</div> : <div className="freelance-empty"><Search size={21} /><strong>No tasks found</strong><span>Try another search or category.</span></div>}
      <Modal open={selectedTask !== null} onClose={() => setSelectedTask(null)} title="A good little project">
        {selectedTask && <div className="task-detail-modal"><Badge tone="purple">{selectedTask.category}</Badge><h3>{selectedTask.title}</h3><p className="task-client">{selectedTask.client} · Posted {selectedTask.posted}</p><p>{selectedTask.description}</p><div className="task-detail-meta"><span><DollarSign size={14} />{selectedTask.budget}</span><span><Clock3 size={14} />{selectedTask.duration}</span><span><MapPin size={14} />{selectedTask.location}</span></div><div className="task-skill-tags">{selectedTask.skills.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="form-actions"><span className="task-interest-note"><Users size={14} />{selectedTask.applicants} students interested</span><Button disabled={applied.includes(selectedTask.id)} onClick={() => setApplied((current) => [...current, selectedTask.id])}>{applied.includes(selectedTask.id) ? <><Check size={14} /> Interest sent</> : <>I’m interested <ArrowRight size={14} /></>}</Button></div></div>}
      </Modal>
    </>
  )
}
