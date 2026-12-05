import { ArrowRight, ArrowUpRight, Check, ChevronRight, Plus, Sparkles, Target, TrendingUp, Users, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { activity } from '../data/demo'
import { useApp } from '../context/AppContext'
import Badge from '../components/ui/Badge'
import StudentCard from '../components/ui/StudentCard'
import ProjectCard from '../components/shared/ProjectCard'
import { matchStudentsToProject } from '../engine/matching'

const metrics = [
  { label: 'Profile views', value: '248', change: '+18.2%', icon: Target, tone: 'violet', data: 'M8 26 C18 23 19 18 27 21 S39 15 46 17 S58 7 70 9' },
  { label: 'Team matches', value: '12', change: '+4 this week', icon: Users, tone: 'green', data: 'M8 27 C15 24 20 24 27 18 S40 22 46 14 S58 18 70 7' },
  { label: 'Project reach', value: '1.8k', change: '+12.4%', icon: TrendingUp, tone: 'orange', data: 'M8 27 C17 28 19 15 28 18 S39 11 46 14 S58 10 70 6' },
]

export default function Dashboard() {
  const { projects, students, currentUser } = useApp()
  const suggestedMatches = projects[0] ? matchStudentsToProject(projects[0], students, currentUser).slice(0, 3) : []
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()
  return (
    <div className="dashboard-page">
      <section className="welcome-row"><div><div className="eyebrow"><span className="live-dot" /> {today}</div><h1>Your next great thing<br className="title-break" /> starts <span>with the right people.</span></h1><p>You’ve got a good thing going, Jordan. Here’s what’s happening in your corner of campus.</p></div><Link to="/create-project" className="button button-primary"><Plus size={17} /> Start a project</Link></section>
      <section className="hero-banner"><div className="hero-content"><div className="hero-kicker"><Sparkles size={14} /> YOUR WEEKLY CREW BRIEF</div><h2>Small teams.<br />Big energy.</h2><p>12 talented people are looking for a teammate just like you. Your next collaborator might be one click away.</p><Link to="/find-teammates" className="hero-link">Meet your people <ArrowRight size={16} /></Link></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core"><Zap size={29} fill="currentColor" /></div><div className="orbit-avatar orbit-avatar-one">SC</div><div className="orbit-avatar orbit-avatar-two">MJ</div><div className="orbit-avatar orbit-avatar-three">PP</div><div className="orbit-avatar orbit-avatar-four">LM</div><div className="orbit-spark spark-one">✳</div><div className="orbit-spark spark-two">✦</div></div><div className="banner-deco deco-one" /><div className="banner-deco deco-two" /></section>
      <section className="metric-grid" aria-label="Your activity metrics">{metrics.map(({ label, value, change, icon: Icon, tone, data }) => <article className="metric-card" key={label}><div className="metric-top"><span className={`metric-icon metric-${tone}`}><Icon size={17} /></span><span className="metric-change"><TrendingUp size={12} />{change}</span></div><span className="metric-label">{label}</span><div className="metric-bottom"><strong>{value}</strong><svg viewBox="0 0 78 34" preserveAspectRatio="none" aria-hidden="true"><path d={`${data} L70 34 L8 34 Z`} className={`spark-area spark-${tone}`} /><path d={data} className={`spark-line line-${tone}`} /></svg></div></article>)}</section>
      <div className="dashboard-grid"><section className="content-panel team-panel"><div className="section-heading"><div><div className="section-title-row"><h2>People you might click with</h2><span className="heading-dot" /></div><p>{projects[0] ? `Best matches for ${projects[0].title}.` : 'Thoughtful matches, based on the things you love making.'}</p></div><Link to="/find-teammates" className="text-link">See all <ArrowUpRight size={14} /></Link></div><div className="match-stack">{suggestedMatches.map((match) => <StudentCard key={match.student.id} student={match.student} score={match.score} reasons={match.reasons} />)}</div><Link to="/ai-team-builder" className="subtle-ai-link"><Sparkles size={15} /> Want a team built around your idea? <span>Try AI team builder <ArrowRight size={13} /></span></Link></section>
        <aside className="content-panel activity-panel"><div className="section-heading"><div><h2>Your corner</h2><p>A little good news, lately.</p></div><Link to="/my-team" className="dots-button" aria-label="View team activity">···</Link></div><div className="activity-feed">{activity.map((item) => <div className="activity-item" key={item.name}><div className={`activity-avatar activity-${item.color}`}>{item.initials}</div><div className="activity-copy"><p><strong>{item.name}</strong> {item.action}</p><span>{item.target}</span><small>{item.time}</small></div></div>)}</div><Link to="/discover" className="activity-footer">All activity <ArrowRight size={14} /></Link></aside>
      </div>
      <section className="projects-section"><div className="section-heading"><div><div className="section-title-row"><h2>Projects with room for you</h2><Badge tone="purple">CURATED FOR YOU</Badge></div><p>Good ideas are even better when they’re shared.</p></div><Link to="/discover" className="text-link">Explore projects <ArrowUpRight size={14} /></Link></div><div className="project-grid">{projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}</div></section>
      <section className="bottom-nudge"><div className="nudge-icon"><Check size={17} /></div><div><strong>Your profile is looking good, Jordan.</strong><p>Add one more skill to stand out to 8 new project teams.</p></div><Link to="/profile">Polish your profile <ChevronRight size={15} /></Link><span className="nudge-spark"><Sparkles size={22} /></span></section>
    </div>
  )
}
