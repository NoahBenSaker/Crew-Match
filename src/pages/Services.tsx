import { useMemo, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, Building2, Car, Check, Github, MessageCircle, Palette, PanelsTopLeft, PenLine, Presentation, Search, Sparkles, Star, Utensils, Video } from 'lucide-react'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { useApp } from '../context/AppContext'

interface StudentService {
  id: string
  providerId: string
  category: string
  title: string
  description: string
  skills: string[]
  rate: string
  rating: string
  completed: number
  icon: typeof Palette
  tone: string
}

const serviceListings: StudentService[] = [
  { id: '1', providerId: '1', category: 'Design', title: 'Early-stage product design', description: 'From fuzzy idea to a friendly first prototype. I’ll help you get clear on the flow, then make it feel like you.', skills: ['Product design', 'Figma', 'Prototyping'], rate: '$30–45 / hr', rating: '4.9', completed: 12, icon: Palette, tone: 'violet' },
  { id: '2', providerId: '4', category: 'Writing', title: 'Your story, in the right words', description: 'Warm, human launch copy for student teams who care a lot about what they’re making.', skills: ['Copywriting', 'Brand voice', 'Social'], rate: '$25–35 / hr', rating: '5.0', completed: 8, icon: PenLine, tone: 'orange' },
  { id: '3', providerId: '5', category: 'Research', title: 'Talk to the people you’re building for', description: 'I can plan a small round of user interviews and turn what you learn into a clear next step.', skills: ['User interviews', 'Research', 'Synthesis'], rate: '$30–40 / hr', rating: '4.8', completed: 9, icon: MessageCircle, tone: 'green' },
  { id: '4', providerId: '8', category: 'Pitch support', title: 'Make your next pitch feel natural', description: 'Get a thoughtful second set of eyes on your story, deck, and the questions you might get.', skills: ['Storytelling', 'Pitch decks', 'Strategy'], rate: '$35–50 / hr', rating: '4.9', completed: 6, icon: Presentation, tone: 'violet' },
]

const categories = ['All services', 'Design', 'Writing', 'Research', 'Pitch support']
const integrationCategories = ['All integrations', 'Campus services', 'Team tools'] as const
const teamIntegrations = [
  { id: 'yassir', name: 'Yassir transport', category: 'Campus services', description: 'Plan a ride to campus meetups and team events.', detail: 'Local demo · rides are not booked', icon: Car, tone: 'green' },
  { id: 'coworking', name: 'Coworking spaces', category: 'Campus services', description: 'Find a shared desk for a focused team work session.', detail: 'Mock campus spaces · no reservation made', icon: Building2, tone: 'violet' },
  { id: 'libraries', name: 'Libraries', category: 'Campus services', description: 'Explore quiet study rooms and library meeting spots.', detail: 'Sample locations · availability is simulated', icon: BookOpen, tone: 'orange' },
  { id: 'food', name: 'Food delivery', category: 'Campus services', description: 'Keep your crew fueled during a long build session.', detail: 'Demo menu · no order is placed', icon: Utensils, tone: 'green' },
  { id: 'github', name: 'GitHub', category: 'Team tools', description: 'Keep code, issues, and project updates in one place.', detail: 'Mock connection · no account access', icon: Github, tone: 'violet' },
  { id: 'figma', name: 'Figma', category: 'Team tools', description: 'Bring design files and prototypes into your workflow.', detail: 'Mock connection · no files imported', icon: PanelsTopLeft, tone: 'orange' },
  { id: 'discord', name: 'Discord', category: 'Team tools', description: 'Give your team a home for quick conversations.', detail: 'Mock connection · no server created', icon: MessageCircle, tone: 'violet' },
  { id: 'google-meet', name: 'Google Meet', category: 'Team tools', description: 'Coordinate video check-ins and project conversations.', detail: 'Mock connection · no meeting created', icon: Video, tone: 'green' },
]

export default function Services() {
  const { students } = useApp()
  const [category, setCategory] = useState('All services')
  const [integrationCategory, setIntegrationCategory] = useState<(typeof integrationCategories)[number]>('All integrations')
  const [connectedIntegrations, setConnectedIntegrations] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [selectedService, setSelectedService] = useState<StudentService | null>(null)
  const [requestSent, setRequestSent] = useState<string[]>([])
  const [notice, setNotice] = useState('')
  const services = useMemo(() => serviceListings.filter((service) => {
    const provider = students.find((student) => student.id === service.providerId)
    const searchable = `${service.title} ${service.description} ${service.skills.join(' ')} ${provider?.name ?? ''}`.toLowerCase()
    return (category === 'All services' || service.category === category) && searchable.includes(query.toLowerCase())
  }), [category, query, students])
  const visibleIntegrations = teamIntegrations.filter((integration) =>
    integrationCategory === 'All integrations' || integration.category === integrationCategory,
  )

  function toggleIntegration(integrationId: string) {
    const integration = teamIntegrations.find((item) => item.id === integrationId)
    if (!integration) return
    const wasConnected = connectedIntegrations.includes(integrationId)
    setConnectedIntegrations((current) => wasConnected
      ? current.filter((id) => id !== integrationId)
      : [...current, integrationId],
    )
    setNotice(wasConnected
      ? `${integration.name} disconnected in this demo.`
      : `${integration.name} connected in this demo. No external service was contacted.`)
  }

  function requestIntroduction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedService || requestSent.includes(selectedService.id)) return
    setRequestSent((current) => [...current, selectedService.id])
    setNotice(`Introduction requested for ${selectedService.title}.`)
    setSelectedService(null)
  }

  return (
    <>
      <div className="page-heading"><div className="eyebrow">YOUR TEAM’S TOOLKIT</div><h1>A little help for <span>your crew.</span></h1><p>Connect the tools you use and find local essentials for your next team session.</p></div>
      <section className="integration-hub" aria-labelledby="integration-heading">
        <div className="integration-hub-heading"><div><div className="eyebrow">SIMPLE, SIMULATED CONNECTIONS</div><h2 id="integration-heading">Tools and essentials for the team</h2><p>Connect apps or explore campus services. Everything here is a local demo—no accounts, bookings, or orders are created.</p></div><Badge tone="purple">{connectedIntegrations.length} connected</Badge></div>
        <div className="integration-filters" aria-label="Filter integrations">{integrationCategories.map((item) => <button type="button" key={item} aria-pressed={integrationCategory === item} className={integrationCategory === item ? 'integration-filter-active' : ''} onClick={() => setIntegrationCategory(item)}>{item}</button>)}</div>
        <div className="integration-grid">{visibleIntegrations.map((integration) => {
          const Icon = integration.icon
          const connected = connectedIntegrations.includes(integration.id)
          return <article className={`integration-card ${connected ? 'integration-card-connected' : ''}`} key={integration.id}>
            <div className="integration-card-top"><span className={`metric-icon metric-${integration.tone}`}><Icon size={18} /></span><Badge tone={integration.category === 'Campus services' ? 'green' : 'purple'}>{integration.category === 'Campus services' ? 'CAMPUS' : 'TEAM TOOL'}</Badge></div>
            <h3>{integration.name}</h3>
            <p>{integration.description}</p>
            <small>{integration.detail}</small>
            <Button variant={connected ? 'secondary' : 'primary'} onClick={() => toggleIntegration(integration.id)} aria-pressed={connected}>{connected ? <><Check size={14} /> Connected</> : <>Connect <ArrowRight size={14} /></>}</Button>
          </article>
        })}</div>
      </section>
      {notice && <p className="interaction-notice" role="status">{notice}</p>}
      <div className="service-marketplace-heading"><div className="eyebrow">STUDENT-TO-STUDENT SUPPORT</div><h2>Need an extra set of hands?</h2><p>Meet students sharing the skills your project could use.</p></div>
      <section className="service-welcome"><div className="service-welcome-icon"><Sparkles size={20} /></div><div><strong>Small ask, big difference.</strong><p>These are real students sharing real skills. Every introduction starts with a friendly conversation.</p></div><div className="service-welcome-note"><span>4.9</span><Star size={13} fill="currentColor" /> community rating</div></section>
      <div className="services-toolbar"><label className="search-box page-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a skill or service..." /></label></div>
      <div className="filter-pills">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`filter-pill ${category === item ? 'filter-pill-active' : ''}`}>{item}</button>)}</div>
      <div className="service-results-heading"><div><h2>A few good people to know</h2><p>{services.length} student services · kind humans, thoughtful work</p></div></div>
      {services.length ? <div className="service-list">{services.map((service) => {
        const provider = students.find((student) => student.id === service.providerId)
        if (!provider) return null
        const Icon = service.icon
        const requested = requestSent.includes(service.id)
        return <article className="service-listing" key={service.id}>
          <div className={`service-listing-icon metric-${service.tone}`}><Icon size={20} /></div>
          <div className="service-listing-main"><div className="service-listing-top"><Badge tone="purple">{service.category}</Badge><span className="service-rating"><Star size={12} fill="currentColor" />{service.rating} <small>({service.completed})</small></span></div><h3>{service.title}</h3><p>{service.description}</p><div className="task-skill-tags">{service.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
          <div className="service-provider"><div className={`avatar avatar-${provider.id}`}><span>{provider.avatar}</span></div><strong>{provider.name}</strong><span>{provider.role}</span><b>{service.rate}</b><button disabled={requested} onClick={() => setSelectedService(service)}>{requested ? <><Check size={13} /> Requested</> : <>Say hello <ArrowUpRight size={13} /></>}</button></div>
        </article>
      })}</div> : <div className="freelance-empty"><Search size={21} /><strong>No services found</strong><span>Try a different search or category.</span></div>}
      <Modal open={selectedService !== null} onClose={() => setSelectedService(null)} title="Ask for an introduction">
        {selectedService && <form className="service-request-form" onSubmit={requestIntroduction}><p>Send a friendly note to <strong>{students.find((student) => student.id === selectedService.providerId)?.name}</strong> about <strong>{selectedService.title}</strong>.</p><label className="form-label">What are you working on?<textarea required rows={4} placeholder="Share a little context and what kind of help would be useful..." /></label><div className="form-actions"><button type="button" className="button button-ghost" onClick={() => setSelectedService(null)}>Not now</button><Button type="submit">Request introduction <ArrowRight size={14} /></Button></div></form>}
      </Modal>
    </>
  )
}
