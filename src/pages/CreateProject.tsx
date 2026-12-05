import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Plus, Sparkles, WandSparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { analyzeProject, type ProjectAnalysisResult } from '../engine/projectAnalysis'

function parseList(value: string) {
  return [...new Set(value.split(',').map((item) => item.trim()).filter(Boolean))]
}

export default function CreateProject() {
  const { addProject } = useApp()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Technology')
  const [skills, setSkills] = useState('')
  const [roles, setRoles] = useState('')
  const [availability, setAvailability] = useState('5–8 hours / week')
  const [spots, setSpots] = useState('2')
  const [error, setError] = useState('')
  const [analysis, setAnalysis] = useState<ProjectAnalysisResult | null>(null)

  function runAnalysis() {
    setAnalysis(analyzeProject({
      title,
      description,
      requiredSkills: parseList(skills),
      roles: parseList(roles),
    }))
  }

  function addSuggestions() {
    if (!analysis) return
    setSkills(parseList([skills, ...analysis.missingSkills].filter(Boolean).join(',')).join(', '))
    setRoles(parseList([roles, ...analysis.suggestedRoles].filter(Boolean).join(',')).join(', '))
    setAnalysis(null)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim() || !description.trim()) {
      setError('Add a project name and a short description to continue.')
      return
    }

    const requiredSkills = parseList(skills)
    const project = addProject({
      title: title.trim(),
      description: description.trim(),
      category,
      requiredSkills,
      roles: parseList(roles),
      availability,
      members: 1,
      spots: Number(spots),
      tags: requiredSkills.slice(0, 3),
      color: 'lavender',
    })
    navigate(`/find-teammates?project=${encodeURIComponent(project.id)}`)
  }

  return (
    <>
      <Link to="/dashboard" className="back-link"><ArrowLeft size={15} /> Back to dashboard</Link>
      <div className="form-page">
        <div className="page-heading">
          <div className="eyebrow">GOOD IDEAS START HERE</div>
          <h1>Make a little <span>room for big things.</span></h1>
          <p>Share what you’re dreaming up. Your people are out there.</p>
        </div>
        <form className="project-form" onSubmit={submit}>
          <div className="form-progress"><span className="progress-step progress-step-active"><span>1</span> The idea</span><i /><span className="progress-step"><span>2</span> Your crew</span><i /><span className="progress-step"><span>3</span> Make it real</span></div>
          <label className="form-label">What are you calling it?<input required value={title} onChange={(event) => { setTitle(event.target.value); setAnalysis(null) }} placeholder="e.g. Campus Compass" maxLength={70} /></label>
          <label className="form-label">Tell us a little more<textarea required rows={4} value={description} onChange={(event) => { setDescription(event.target.value); setAnalysis(null) }} placeholder="What are you hoping to build? What problem makes you curious?" maxLength={320} /></label>
          <div className="form-row">
            <label className="form-label">Where does it fit?<select value={category} onChange={(event) => setCategory(event.target.value)}><option>Technology</option><option>EdTech</option><option>Climate</option><option>AI & Learning</option><option>Social impact</option><option>Arts & culture</option></select></label>
            <label className="form-label">Open spots<select value={spots} onChange={(event) => setSpots(event.target.value)}><option value="1">1 teammate</option><option value="2">2 teammates</option><option value="3">3 teammates</option><option value="4">4+ teammates</option></select></label>
          </div>
          <label className="form-label">Required skills <span className="optional-label">Separate skills with commas</span><input value={skills} onChange={(event) => { setSkills(event.target.value); setAnalysis(null) }} placeholder="Design, React, community building..." /></label>
          <label className="form-label">Roles you’re looking for <span className="optional-label">Separate roles with commas</span><input value={roles} onChange={(event) => { setRoles(event.target.value); setAnalysis(null) }} placeholder="Product designer, frontend developer..." /></label>
          <div className="form-row">
            <label className="form-label">Availability<select value={availability} onChange={(event) => setAvailability(event.target.value)}><option>Flexible</option><option>1–2 hours / week</option><option>3–5 hours / week</option><option>5–8 hours / week</option><option>9+ hours / week</option></select></label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="analysis-box">
            <div className="analysis-intro"><span className="builder-icon"><WandSparkles size={18} /></span><div><strong>Find the missing pieces</strong><p>Get a quick AI-style skills and role check for your idea.</p></div></div>
            <button type="button" className="button button-secondary" onClick={runAnalysis} disabled={!title.trim() && !description.trim()}><Sparkles size={14} /> Analyze my project</button>
            {analysis && <div className="analysis-results" aria-live="polite">
              <p>{analysis.summary}</p>
              <div className="suggestion-columns">
                <div><strong>Suggested skills</strong>{analysis.missingSkills.length ? <ul>{analysis.missingSkills.map((skill) => <li key={skill}><Plus size={12} />{skill}</li>)}</ul> : <span className="suggestion-empty"><Check size={12} /> No gaps found</span>}</div>
                <div><strong>Suggested roles</strong>{analysis.suggestedRoles.length ? <ul>{analysis.suggestedRoles.map((role) => <li key={role}><Plus size={12} />{role}</li>)}</ul> : <span className="suggestion-empty"><Check size={12} /> No gaps found</span>}</div>
              </div>
              {(analysis.missingSkills.length > 0 || analysis.suggestedRoles.length > 0) && <button type="button" className="analysis-add-button" onClick={addSuggestions}>Add suggestions to my project <ArrowRight size={13} /></button>}
            </div>}
          </div>
          <div className="form-tip"><Sparkles size={17} /><span>Clear skills and roles help the right teammates find your project.</span></div>
          <div className="form-actions"><Link to="/dashboard" className="button button-ghost">Cancel</Link><button className="button button-primary" type="submit">Create project <ArrowRight size={16} /></button></div>
        </form>
      </div>
    </>
  )
}
