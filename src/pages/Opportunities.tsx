import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Award, Bookmark, BriefcaseBusiness, Check, GraduationCap, Heart, Search, Sparkles } from 'lucide-react'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

interface Opportunity {
  id: string
  type: string
  category: string
  title: string
  organization: string
  description: string
  deadline: string
  detail: string
  icon: typeof Award
  tone: string
  featured?: boolean
}

const opportunities: Opportunity[] = [
  { id: '1', type: 'CAMPUS CHALLENGE', category: 'Challenges', title: 'Stanford Social Innovation Challenge', organization: 'Haas Center for Public Service', description: 'Bring a big-hearted idea to life with mentorship, a community of builders, and up to $10,000 in project support.', deadline: 'Dec 18, 2026', detail: 'Open to Stanford students and recent alumni. Teams receive weekly mentor sessions, a prototyping budget, and a chance to present at the spring showcase.', icon: Award, tone: 'violet', featured: true },
  { id: '2', type: 'INTERNSHIP', category: 'Internships', title: 'Product Design Intern', organization: 'Figma · San Francisco / Hybrid', description: 'Help shape how millions of people bring their ideas to life. Student-friendly, summer 2027.', deadline: 'Jan 6, 2027', detail: 'A 12-week summer internship working with product designers, researchers, and engineers. Applications welcome from students graduating in 2027 or 2028.', icon: BriefcaseBusiness, tone: 'green' },
  { id: '3', type: 'FELLOWSHIP', category: 'Fellowships', title: 'NextGen Climate Fellows', organization: 'Climate Justice Alliance', description: 'A semester-long community for student changemakers working toward a more livable future.', deadline: 'Jan 15, 2027', detail: 'The fellowship includes a $2,500 stipend, monthly workshops, and a small cohort of student organizers and builders.', icon: GraduationCap, tone: 'orange' },
  { id: '4', type: 'STUDENT FUND', category: 'Funding', title: 'The Cardinal Student Builder Fund', organization: 'Stanford Student Ventures', description: 'Small, fast grants for student teams testing an early idea or building their first prototype.', deadline: 'Rolling · next review Jan 12', detail: 'Apply for up to $5,000 in non-dilutive funding. Teams should share a one-page plan and how the funds will help them learn something quickly.', icon: Sparkles, tone: 'violet' },
  { id: '5', type: 'RESEARCH ROLE', category: 'Internships', title: 'Undergraduate Research Assistant · Human-Centered AI', organization: 'Stanford HAI · On campus', description: 'Join a small interdisciplinary lab studying how people make decisions alongside AI systems.', deadline: 'Jan 9, 2027', detail: '10–12 hours per week during winter and spring quarter. Prior research experience is welcome but not required.', icon: BriefcaseBusiness, tone: 'green' },
  { id: '6', type: 'BUILDER PROGRAM', category: 'Fellowships', title: 'Dorm Room Fund Fellowship', organization: 'Dorm Room Fund', description: 'A practical, founder-first program for students exploring the earliest days of building a company.', deadline: 'Feb 2, 2027', detail: 'Join a small peer cohort, meet student founders across the country, and get support as you learn what your idea needs next.', icon: Heart, tone: 'orange' },
]

const categories = ['For you', 'Fellowships', 'Internships', 'Funding', 'Challenges']

export default function Opportunities() {
  const [category, setCategory] = useState('For you')
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [interested, setInterested] = useState<string[]>([])
  const [selected, setSelected] = useState<Opportunity | null>(null)
  const visible = useMemo(() => opportunities.filter((opportunity) => {
    const categoryMatches = category === 'For you' || opportunity.category === category
    const searchable = `${opportunity.title} ${opportunity.organization} ${opportunity.description} ${opportunity.type}`.toLowerCase()
    return categoryMatches && searchable.includes(query.toLowerCase())
  }), [category, query])
  const featured = visible.find((opportunity) => opportunity.featured)

  function toggleSaved(id: string) {
    setSaved((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id])
  }

  return (
    <>
      <div className="page-heading"><div className="eyebrow">A LITTLE DOOR OPENING</div><h1>Big things<br /><span>are out there.</span></h1><p>Programs, fellowships, and opportunities for people who like to make things happen.</p></div>
      <section className="opportunity-welcome"><div className="opportunity-welcome-icon"><Sparkles size={18} /></div><div><strong>Good things are growing this season.</strong><p>We found a few next steps that feel right for curious, collaborative builders.</p></div><div className="opportunity-match"><span>6</span><small>picked for<br />your interests</small></div></section>
      <div className="opportunity-toolbar"><label className="search-box page-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search opportunities..." /></label></div>
      <div className="filter-pills">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`filter-pill ${category === item ? 'filter-pill-active' : ''}`}>{item === 'For you' && <Sparkles size={12} />}{item}</button>)}</div>
      {featured && category === 'For you' && !query && <button className="featured-opportunity" onClick={() => setSelected(featured)}><div className="featured-opportunity-copy"><Badge tone="orange"><Sparkles size={11} /> HAND-PICKED FOR YOU</Badge><span className="eyebrow">{featured.type} · {featured.organization}</span><h2>{featured.title}</h2><p>{featured.description}</p><span className="featured-opportunity-link">Take a closer look <ArrowRight size={14} /></span></div><div className="featured-opportunity-art"><div className="opportunity-art-ring" /><Award size={34} /><span>✦</span></div></button>}
      <div className="opportunity-results-heading"><div><h2>{category === 'For you' ? 'A few paths worth exploring' : category}</h2><p>{visible.length} opportunities · current as of December 2026</p></div><span>{saved.length} saved</span></div>
      {visible.length ? <div className="opportunity-grid">{visible.filter((opportunity) => !(featured && opportunity.id === featured.id && category === 'For you' && !query)).map((opportunity) => {
        const Icon = opportunity.icon
        return <article className="opportunity-tile" key={opportunity.id}>
          <div className="opportunity-tile-top"><span className={`opportunity-icon metric-${opportunity.tone}`}><Icon size={20} /></span><button className={`icon-button ${saved.includes(opportunity.id) ? 'is-saved' : ''}`} aria-label={saved.includes(opportunity.id) ? 'Unsave opportunity' : 'Save opportunity'} onClick={() => toggleSaved(opportunity.id)}><Bookmark size={16} fill={saved.includes(opportunity.id) ? 'currentColor' : 'none'} /></button></div>
          <span className="eyebrow">{opportunity.type}</span><h3>{opportunity.title}</h3><span className="opportunity-organization">{opportunity.organization}</span><p>{opportunity.description}</p>
          <div className="opportunity-tile-bottom"><Badge tone="orange">Closes {opportunity.deadline}</Badge><button onClick={() => setSelected(opportunity)}>Details <ArrowUpRight size={13} /></button></div>
        </article>
      })}</div> : <div className="freelance-empty"><Search size={21} /><strong>No opportunities found</strong><span>Try another search or category.</span></div>}
      <Modal open={selected !== null} onClose={() => setSelected(null)} title="Opportunity details">
        {selected && <div className="opportunity-detail"><Badge tone="purple">{selected.type}</Badge><h3>{selected.title}</h3><span>{selected.organization}</span><p>{selected.detail}</p><div className="opportunity-deadline"><span className="eyebrow">NEXT DEADLINE</span><strong>{selected.deadline}</strong></div><div className="form-actions"><button className="button button-ghost" onClick={() => toggleSaved(selected.id)}><Bookmark size={14} />{saved.includes(selected.id) ? 'Saved' : 'Save for later'}</button><Button disabled={interested.includes(selected.id)} onClick={() => setInterested((current) => [...current, selected.id])}>{interested.includes(selected.id) ? <><Check size={14} /> Added to your list</> : <>I’m interested <ArrowRight size={14} /></>}</Button></div></div>}
      </Modal>
    </>
  )
}
