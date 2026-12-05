import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { ArrowRight, Check, ExternalLink, Github, Linkedin, MapPin, Pencil, Plus, Sparkles, X } from 'lucide-react'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'
import type { ExperienceLevel, SkillExpertise } from '../types'

const skillOptions = [
  'React', 'TypeScript', 'JavaScript', 'Python', 'AI', 'Machine Learning',
  'UI/UX', 'Figma', 'Networking', 'Marketing', 'Data analysis',
  'Product management', 'Communication', 'Research', 'Writing', 'Leadership',
]

const interestOptions = [
  'AI', 'Community', 'Education', 'Climate', 'Entrepreneurship',
  'Accessibility', 'Product design', 'Technology', 'Networking',
  'Sustainability', 'Student wellbeing', 'Mobile apps',
]

const experienceLevels: ExperienceLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert']

interface ProfileDraft {
  name: string
  role: string
  bio: string
  skills: string[]
  expertise: SkillExpertise[]
  interests: string[]
}

export default function Profile() {
  const { currentUser, updateCurrentUser } = useApp()
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [name, setName] = useState(currentUser.name)
  const [role, setRole] = useState(currentUser.role)
  const [bio, setBio] = useState(currentUser.bio ?? '')
  const [skills, setSkills] = useState(currentUser.skills)
  const [expertise, setExpertise] = useState<SkillExpertise[]>(() => currentUser.expertise
    ?? currentUser.skills.map((skill) => ({ name: skill, description: '', level: 'Intermediate' })))
  const [interests, setInterests] = useState(currentUser.interests)
  const [skillDraft, setSkillDraft] = useState('')
  const [interestDraft, setInterestDraft] = useState('')
  const [editBaseline, setEditBaseline] = useState<ProfileDraft | null>(null)

  function beginEdit() {
    setEditBaseline({
      name,
      role,
      bio,
      skills: [...skills],
      expertise: expertise.map((item) => ({ ...item })),
      interests: [...interests],
    })
    setEditing(true)
    setSaved(false)
  }

  function cancelEdit() {
    if (editBaseline) {
      setName(editBaseline.name)
      setRole(editBaseline.role)
      setBio(editBaseline.bio)
      setSkills(editBaseline.skills)
      setExpertise(editBaseline.expertise)
      setInterests(editBaseline.interests)
    }
    setSkillDraft('')
    setInterestDraft('')
    setEditing(false)
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const updatedProfile = {
      name: name.trim(),
      role: role.trim(),
      bio: bio.trim(),
      skills: [...skills],
      expertise: expertise.filter((item) => skills.includes(item.name)).map((item) => ({ ...item })),
      interests: [...interests],
    }
    updateCurrentUser({ ...currentUser, ...updatedProfile })
    setName(updatedProfile.name)
    setRole(updatedProfile.role)
    setBio(updatedProfile.bio)
    setExpertise(updatedProfile.expertise)
    setEditBaseline(updatedProfile)
    setEditing(false)
    setSaved(true)
  }

  function addSkill() {
    const skill = skillDraft.trim()
    if (!skill) return
    const existing = skills.find((item) => item.toLowerCase() === skill.toLowerCase())
    if (existing) {
      setSkillDraft('')
      return
    }
    setSkills((current) => [...current, skill])
    setExpertise((current) => [...current, { name: skill, description: '', level: 'Beginner' }])
    setSkillDraft('')
  }

  function toggleSkill(skill: string) {
    const existing = skills.find((item) => item.toLowerCase() === skill.toLowerCase())
    if (existing) {
      setSkills((current) => current.filter((item) => item !== existing))
      setExpertise((current) => current.filter((item) => item.name !== existing))
      return
    }
    setSkills((current) => [...current, skill])
    setExpertise((current) => [...current, { name: skill, description: '', level: 'Beginner' }])
  }

  function toggleInterest(interest: string) {
    setInterests((current) => current.includes(interest)
      ? current.filter((item) => item !== interest)
      : [...current, interest])
  }

  function addInterest() {
    const interest = interestDraft.trim()
    if (interest && !interests.some((item) => item.toLowerCase() === interest.toLowerCase())) {
      setInterests((current) => [...current, interest])
    }
    setInterestDraft('')
  }

  function updateExpertise(skill: string, updates: Partial<SkillExpertise>) {
    setExpertise((current) => current.map((item) =>
      item.name === skill ? { ...item, ...updates } : item,
    ))
  }

  function handleEnter(event: KeyboardEvent<HTMLInputElement>, action: () => void) {
    if (event.key === 'Enter') {
      event.preventDefault()
      action()
    }
  }

  return (
    <>
      <div className="page-heading"><div className="eyebrow">THIS IS YOUR CORNER OF CREWMATCH</div><h1>A little more<br /><span>you.</span></h1><p>Make it easy for the right people to find you, and even easier to say hello.</p></div>
      {saved && <p className="interaction-notice" role="status">Your profile and expertise are saved for this demo session.</p>}
      <section className="profile-card profile-card-polished">
        <div className="profile-cover profile-cover-polished"><span>CURIOUS BY NATURE · BUILDER BY CHOICE</span><div className="cover-spark"><Sparkles size={21} /></div><div className="profile-cover-lines" /></div>
        <div className="profile-main profile-main-polished"><div className="profile-avatar">{currentUser.avatar}</div><div className="profile-detail">{editing ? <input value={name} onChange={(event) => setName(event.target.value)} aria-label="Your name" /> : <h2>{name}</h2>}<p>{role} · {currentUser.school}</p><div className="profile-location"><MapPin size={14} /> Palo Alto, CA <span>·</span> Class of 2026 <span>·</span> <span className="profile-online"><i /> Open to collaborating</span></div></div><Button variant="secondary" onClick={editing ? cancelEdit : beginEdit}>{editing ? <X size={14} /> : <Pencil size={14} />}{editing ? 'Cancel edit' : 'Edit profile'}</Button></div>
        <form onSubmit={saveProfile}>
          <div className="profile-bio profile-bio-polished">
            {editing ? <><label className="form-label">What do you do?<input value={role} onChange={(event) => setRole(event.target.value)} /></label><label className="form-label">A little about you<textarea rows={4} value={bio} onChange={(event) => setBio(event.target.value)} maxLength={420} /></label></> : <><h3>A little about me</h3><p>{bio}</p></>}
            <section className="profile-expertise-block" aria-labelledby="expertise-heading">
              <div className="profile-section-title"><div><h3 id="expertise-heading">Skills &amp; Expertise</h3><p>Choose your strengths and share what you know.</p></div>{!editing && <button type="button" className="profile-add-skill" onClick={beginEdit}><Plus size={13} /> Add a skill</button>}</div>
              {editing && <>
                <div className="profile-skill-options" aria-label="Choose your skills">
                  {skillOptions.map((skill) => {
                    const selected = skills.some((item) => item.toLowerCase() === skill.toLowerCase())
                    return <button type="button" key={skill} className={selected ? 'profile-selectable-tag profile-selectable-tag-active' : 'profile-selectable-tag'} aria-pressed={selected} onClick={() => toggleSkill(skill)}>{skill}</button>
                  })}
                </div>
                <div className="profile-custom-entry">
                  <input value={skillDraft} onChange={(event) => setSkillDraft(event.target.value)} onKeyDown={(event) => handleEnter(event, addSkill)} placeholder="Add another skill" aria-label="Add a custom skill" />
                  <button type="button" onClick={addSkill}><Plus size={13} /> Add skill</button>
                </div>
              </>}
              <div className="profile-expertise-list">
                {skills.map((skill) => {
                  const detail = expertise.find((item) => item.name === skill)
                  return <article className="profile-expertise-card" key={skill}>
                    <div className="profile-expertise-heading"><strong>{skill}</strong>{editing ? <button type="button" aria-label={`Remove ${skill}`} onClick={() => toggleSkill(skill)}><X size={13} /></button> : <span>{detail?.level ?? 'Intermediate'}</span>}</div>
                    {editing ? <>
                      <label className="profile-expertise-field"><span>What do you know about {skill}?</span><textarea rows={2} value={detail?.description ?? ''} onChange={(event) => updateExpertise(skill, { description: event.target.value })} placeholder="Share what you’ve learned, built, or practiced." /></label>
                      <label className="profile-expertise-field"><span>Experience level</span><select value={detail?.level ?? 'Intermediate'} onChange={(event) => {
                        const level = experienceLevels.find((option) => option === event.target.value)
                        if (level) updateExpertise(skill, { level })
                      }}>{experienceLevels.map((level) => <option value={level} key={level}>{level}</option>)}</select></label>
                    </> : <p>{detail?.description || 'Add a little more about your experience with this skill.'}</p>}
                  </article>
                })}
                {!skills.length && !editing && <p className="profile-no-skills">No skills added yet. Choose Edit profile to add your first skill.</p>}
              </div>
            </section>
            <section className="profile-interests-block" aria-labelledby="interests-heading">
              <div className="profile-section-title"><div><h3 id="interests-heading">Things I’m curious about</h3><p>Interests help us find teammates you’ll enjoy building with.</p></div></div>
              {editing ? <>
                <div className="profile-skill-options" aria-label="Choose your interests">
                  {interestOptions.map((interest) => {
                    const selected = interests.includes(interest)
                    return <button type="button" key={interest} className={selected ? 'profile-selectable-tag profile-selectable-tag-active' : 'profile-selectable-tag'} aria-pressed={selected} onClick={() => toggleInterest(interest)}>{interest}</button>
                  })}
                </div>
                <div className="profile-custom-entry">
                  <input value={interestDraft} onChange={(event) => setInterestDraft(event.target.value)} onKeyDown={(event) => handleEnter(event, addInterest)} placeholder="Add another interest" aria-label="Add a custom interest" />
                  <button type="button" onClick={addInterest}><Plus size={13} /> Add interest</button>
                </div>
              </> : <div className="profile-skills">{interests.map((interest) => <Badge key={interest}>{interest}</Badge>)}</div>}
            </section>
            {editing && <div className="profile-edit-actions"><span>Your changes update your teammate matches.</span><Button type="submit"><Check size={14} /> Save changes</Button></div>}
          </div>
        </form>
        <div className="profile-strength profile-strength-polished"><div className="strength-icon"><Sparkles size={17} /></div><div><strong>Your profile is looking good — 85% complete</strong><p>Add a project you’ve worked on to help people see what you’re all about.</p><div className="profile-progress-track"><span /></div></div><Link to="/create-project">Make it shine <ArrowRight size={14} /></Link></div>
      </section>
      <section className="profile-work-grid">
        <div className="content-panel profile-projects-panel"><div className="section-heading"><div><h2>A few things I’ve made</h2><p>Projects that say a little more about me.</p></div><Link to="/create-project" className="text-link">Add a project <Plus size={13} /></Link></div><div className="profile-project-row"><span className="project-mark mark-lavender">C</span><div><strong>Campus Compass</strong><p>Product design · Finding your place on campus</p></div><ArrowRight size={15} /></div><div className="profile-project-row"><span className="project-mark mark-mint">G</span><div><strong>Greenroom</strong><p>Community research · Small steps, greener days</p></div><ArrowRight size={15} /></div></div>
        <aside className="content-panel profile-links-panel"><div className="section-heading"><div><h2>Find me around</h2><p>Other places I like to make things.</p></div></div><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ExternalLink size={12} /></a><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ExternalLink size={12} /></a><span><MapPin size={14} /> Palo Alto, California</span></aside>
      </section>
      <div className="profile-footer-note"><Sparkles size={14} /> Your profile helps us find people you’ll genuinely enjoy building with.</div>
    </>
  )
}
