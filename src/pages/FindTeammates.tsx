import { useState, type FormEvent } from 'react'
import { ArrowRight, Search, UserPlus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import StudentCard from '../components/ui/StudentCard'
import EmptyState from '../components/shared/EmptyState'
import Modal from '../components/ui/Modal'
import Button from '../components/ui/Button'
import { matchStudentsToProject } from '../engine/matching'
import type { Student } from '../types'
import { useSearchParams } from 'react-router-dom'

export default function FindTeammates() {
  const { projects, students, currentUser, applications, teams, addApplication } = useApp()
  const [query, setQuery] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const [projectId, setProjectId] = useState(searchParams.get('project') ?? projects[0]?.id ?? '')
  const [inviteStudent, setInviteStudent] = useState<Student | null>(null)
  const [inviteMessage, setInviteMessage] = useState('')
  const [notice, setNotice] = useState('')
  const selectedProject = projects.find((project) => project.id === projectId) ?? projects[0]
  const normalizedQuery = query.toLowerCase()
  const matches = selectedProject
    ? matchStudentsToProject(selectedProject, students, currentUser).filter(({ student }) =>
      `${student.name} ${student.role} ${student.school} ${student.skills.join(' ')} ${student.interests.join(' ')} ${student.preferredRoles.join(' ')}`
        .toLowerCase().includes(normalizedQuery),
    )
    : []
  const hasApplied = selectedProject && applications.some((application) =>
    application.type === 'project_application'
    && application.projectId === selectedProject.id
    && application.studentId === currentUser.id,
  )
  const isProjectOwner = selectedProject && teams.some((team) =>
    team.projectId === selectedProject.id && team.memberIds.includes(currentUser.id),
  )

  function hasInvited(studentId: string) {
    return applications.some((application) =>
      application.type === 'team_invitation'
      && application.projectId === selectedProject?.id
      && application.studentId === studentId
      && application.fromStudentId === currentUser.id
      && application.status !== 'rejected',
    )
  }

  function applyToProject() {
    if (!selectedProject || hasApplied) return
    addApplication({
      type: 'project_application',
      projectId: selectedProject.id,
      studentId: currentUser.id,
      message: `I'd love to join ${selectedProject.title} and contribute my skills.`,
    })
    setNotice(`Your application to ${selectedProject.title} has been sent.`)
  }

  function sendInvitation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedProject || !inviteStudent || hasInvited(inviteStudent.id)) return
    addApplication({
      type: 'team_invitation',
      projectId: selectedProject.id,
      studentId: inviteStudent.id,
      fromStudentId: currentUser.id,
      message: inviteMessage.trim() || `Would you like to join ${selectedProject.title}?`,
    })
    setNotice(`Invitation sent to ${inviteStudent.name}.`)
    setInviteStudent(null)
    setInviteMessage('')
  }

  return (
    <>
      <div className="page-heading"><div className="eyebrow">BETTER TOGETHER</div><h1>Find your <span>kind of people.</span></h1><p>Meet thoughtful teammates who bring different strengths to the table.</p></div>
      <div className="discover-toolbar">
        <label className="search-box page-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, skill, or school..." /></label>
        <label className="visually-hidden" htmlFor="match-project">Match project</label>
        <select id="match-project" className="match-project-select" value={selectedProject?.id ?? ''} onChange={(event) => { setProjectId(event.target.value); setSearchParams({ project: event.target.value }); setNotice('') }}>
          {projects.map((project) => <option value={project.id} key={project.id}>{project.title}</option>)}
        </select>
      </div>
      {selectedProject && <>
        <p className="match-context">Matches ranked for <strong>{selectedProject.title}</strong> · weighted by skills, availability, interests, and preferred roles.</p>
        {isProjectOwner ? <section className="apply-project-panel"><div className="apply-project-icon"><UserPlus size={17} /></div><div><strong>You’re building {selectedProject.title}</strong><p>Invite a teammate from the matches below to grow your crew.</p></div></section> : <section className="apply-project-panel">
          <div className="apply-project-icon"><UserPlus size={17} /></div>
          <div><strong>Want to join {selectedProject.title}?</strong><p>Send the project team a quick application.</p></div>
          <Button variant={hasApplied ? 'secondary' : 'primary'} onClick={applyToProject} disabled={hasApplied || selectedProject.spots <= 0}>{hasApplied ? 'Application sent' : selectedProject.spots <= 0 ? 'Team full' : 'Apply to project'} <ArrowRight size={14} /></Button>
        </section>}
      </>}
      {notice && <p className="interaction-notice" role="status">{notice}</p>}
      <div className="match-stack teammate-results">
        {matches.map((match) => <StudentCard
          key={match.student.id}
          student={match.student}
          score={match.score}
          reasons={match.reasons}
          actionLabel={selectedProject?.spots === 0 ? 'Team full' : hasInvited(match.student.id) ? 'Invited' : 'Invite'}
          actionDisabled={selectedProject?.spots === 0 || hasInvited(match.student.id)}
          onAction={() => { setInviteStudent(match.student); setInviteMessage('') }}
        />)}
        {!matches.length && <EmptyState title="No teammates found" description="Try searching for another skill, role, or school." />}
      </div>
      <Modal open={inviteStudent !== null} onClose={() => setInviteStudent(null)} title={`Invite ${inviteStudent?.name ?? 'a teammate'}`}>
        <form className="invite-form" onSubmit={sendInvitation}>
          <p>Invite them to join <strong>{selectedProject?.title}</strong>. Add a note to make it personal.</p>
          <label className="form-label">Your message<textarea rows={3} value={inviteMessage} onChange={(event) => setInviteMessage(event.target.value)} placeholder="Tell them what you’d love to build together..." maxLength={240} /></label>
          <div className="form-actions"><button type="button" className="button button-ghost" onClick={() => setInviteStudent(null)}>Cancel</button><Button type="submit"><UserPlus size={14} /> Send invitation</Button></div>
        </form>
      </Modal>
    </>
  )
}
