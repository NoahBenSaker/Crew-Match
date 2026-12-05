import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProjectCard from '../components/shared/ProjectCard'
import EmptyState from '../components/shared/EmptyState'

export default function Discover() {
  const { projects } = useApp()
  const [searchParams] = useSearchParams()
  const routeQuery = searchParams.get('query') ?? ''
  const [query, setQuery] = useState(routeQuery)
  const [category, setCategory] = useState('For you')
  const categories = useMemo(() => ['For you', ...new Set(projects.map((project) => project.category))], [projects])

  useEffect(() => {
    setQuery(routeQuery)
  }, [routeQuery])

  const filtered = projects.filter((project) => {
    const searchable = `${project.title} ${project.description} ${project.category} ${project.tags.join(' ')} ${project.requiredSkills.join(' ')} ${project.roles.join(' ')}`.toLowerCase()
    return searchable.includes(query.toLowerCase()) && (category === 'For you' || project.category === category)
  })
  return <><div className="page-heading"><div className="eyebrow">FIND YOUR NEXT THING</div><h1>Discover <span>what’s possible.</span></h1><p>Explore projects, people, and ideas from your campus community.</p></div><div className="discover-toolbar"><label className="search-box page-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, skills, or interests..." /></label></div><div className="filter-pills">{categories.map((filter) => <button key={filter} onClick={() => setCategory(filter)} className={`filter-pill ${category === filter ? 'filter-pill-active' : ''}`}>{filter}</button>)}</div>{filtered.length ? <div className="project-grid discover-grid">{filtered.map((project) => <ProjectCard key={project.id} project={project} />)}</div> : <EmptyState title="No projects found" description="Try a different search term or category to find your next collaboration." />}</>
}
