import { useState } from 'react'
import { ArrowRight, Sparkles, WandSparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import StudentCard from '../components/ui/StudentCard'
import Button from '../components/ui/Button'
import { analyzeProject } from '../engine/projectAnalysis'
import { matchStudentsToProject } from '../engine/matching'

export default function AITeamBuilder() {
  const { students, currentUser } = useApp()
  const [idea, setIdea] = useState('')
  const [built, setBuilt] = useState(false)
  const suggestions = analyzeProject({ title: 'Your project idea', description: idea, requiredSkills: [], roles: [] })
  const matches = built && idea.trim()
    ? matchStudentsToProject({
      id: 'idea',
      title: 'Your project idea',
      description: idea,
      category: 'Student project',
      requiredSkills: suggestions.missingSkills,
      roles: suggestions.suggestedRoles,
      availability: 'Flexible',
      members: 1,
      spots: 3,
      tags: suggestions.missingSkills,
      color: 'lavender',
    }, students, currentUser).slice(0, 3)
    : []
  return <><div className="page-heading"><div className="eyebrow">A LITTLE HELP FROM AI</div><h1>Build your <span>dream team.</span></h1><p>Tell us what you want to make. We’ll find the people who make it possible.</p></div><section className="builder-panel"><div className="builder-icon"><WandSparkles size={22} /></div><label className="form-label">What are you excited to work on?<textarea rows={4} value={idea} onChange={(event) => { setIdea(event.target.value); setBuilt(false) }} placeholder="I want to create an app that helps students find study groups based on their classes and learning style..." /></label><div className="builder-controls"><span><Sparkles size={14} /> Matched on skills, availability, interests & preferred roles</span><Button onClick={() => setBuilt(true)} disabled={!idea.trim()}>Find my crew <ArrowRight size={15} /></Button></div></section>{built && <section className="results-section"><div className="section-heading"><div><h2>Your first good-fit people</h2><p>Ranked by how their skills, schedule, interests, and role preferences fit your idea.</p></div></div><div className="match-stack">{matches.map((match) => <StudentCard key={match.student.id} student={match.student} score={match.score} reasons={match.reasons} />)}</div></section>}<div className="builder-note"><Sparkles size={16} /><p>Your idea stays yours. AI just helps you find the right people to build it with.</p></div></>
}
