import { ArrowUpRight, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../../types'
import Badge from '../ui/Badge'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className={`project-mark mark-${project.color}`}>{project.title.slice(0, 1)}</div>
      <Badge tone={project.category === 'Climate' ? 'green' : project.category === 'AI & Learning' ? 'orange' : 'purple'}>{project.category}</Badge>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="project-meta"><span>{project.roles.slice(0, 2).join(' · ') || 'Open roles'}</span><span>{project.availability}</span></div>
      <div className="project-footer"><span><Users size={15} />{project.members} members · {project.spots} spots open</span><Link to={`/find-teammates?project=${encodeURIComponent(project.id)}`} aria-label={`Find teammates for ${project.title}`}><ArrowUpRight size={17} /></Link></div>
    </article>
  )
}
