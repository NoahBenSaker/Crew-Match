import { ArrowUpRight, Check, Minus, Users, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import StudentCard from '../components/ui/StudentCard'
import EmptyState from '../components/shared/EmptyState'
import type { Application } from '../types'
import { analyzeTeamSkills, type SkillCoverageItem } from '../engine/teamSkillAnalysis'

function SkillCoverageColumn({ title, items, tone }: { title: string; items: SkillCoverageItem[]; tone: 'covered' | 'partial' | 'missing' }) {
  const Icon = tone === 'covered' ? Check : tone === 'partial' ? Minus : X
  return (
    <section className={`skill-coverage-column skill-coverage-${tone}`}>
      <h4><Icon size={14} />{title}<span>{items.length}</span></h4>
      {items.length ? <ul>{items.map((item) => <li key={item.skill}><strong>{item.skill}</strong><span>{item.memberNames.length ? item.memberNames.join(', ') : 'No team member yet'}</span></li>)}</ul> : <p className="coverage-empty">Nothing in this group.</p>}
    </section>
  )
}

export default function MyTeam() {
  const {
    projects,
    students,
    currentUser,
    teams,
    applications,
    acceptApplication,
    updateApplicationStatus,
  } = useApp()
  const incomingInvitations = applications.filter((application) =>
    application.type === 'team_invitation'
    && application.studentId === currentUser.id
    && application.status === 'pending',
  )
  const incomingApplications = applications.filter((application) =>
    application.type === 'project_application'
    && application.studentId !== currentUser.id
    && application.status === 'pending',
  )
  const sentInvitations = applications.filter((application) =>
    application.type === 'team_invitation'
    && application.fromStudentId === currentUser.id,
  )
  const myApplications = applications.filter((application) =>
    application.type === 'project_application'
    && application.studentId === currentUser.id,
  )

  function getStudent(studentId: string) {
    if (studentId === currentUser.id) return currentUser
    return students.find((student) => student.id === studentId)
  }

  function getProject(projectId: string) {
    return projects.find((project) => project.id === projectId)
  }

  function renderApplication(application: Application) {
    const applicantId = application.type === 'team_invitation'
      ? application.fromStudentId ?? ''
      : application.studentId
    const applicant = getStudent(applicantId)
    const project = getProject(application.projectId)
    if (!applicant || !project) return null

    return (
      <article className="application-row" key={application.id}>
        <div className={`avatar avatar-${applicant.id}`}><span>{applicant.avatar}</span></div>
        <div className="application-copy">
          <strong>{application.type === 'team_invitation' ? `${applicant.name} invited you` : `${applicant.name} applied`}</strong>
          <span>{project.title} · {application.message}</span>
        </div>
        <div className="application-actions">
          <Button onClick={() => acceptApplication(application.id)} disabled={project.spots <= 0}>{project.spots <= 0 ? 'Team full' : <><Check size={14} /> Accept</>}</Button>
          <button className="icon-button decline-button" aria-label={application.type === 'team_invitation' ? 'Decline invitation' : 'Decline application'} onClick={() => updateApplicationStatus(application.id, 'rejected')}><X size={16} /></button>
        </div>
      </article>
    )
  }

  return (
    <>
      <div className="page-heading"><div className="eyebrow">YOUR PEOPLE</div><h1>Good things, <span>in good company.</span></h1><p>Your teams, invitations, and the ideas you’re growing together.</p></div>

      <section className="content-panel team-page-panel">
        <div className="section-heading"><div><h2>Your teams</h2><p>Accept an invite or application to grow a team together.</p></div><Link to="/find-teammates" className="button button-secondary"><Users size={15} /> Find teammates</Link></div>
        {teams.length ? <div className="team-list">{teams.map((team) => {
          const project = getProject(team.projectId)
          const members = team.memberIds.map(getStudent).filter((student) => student !== undefined)
          const skillAnalysis = project ? analyzeTeamSkills(project, members) : null
          return <article className="team-card" key={team.id}>
            <div className="team-card-heading"><div><h3>{team.name}</h3><p>{project?.title ?? 'Project team'} · {members.length} members{project ? ` · ${project.spots} spots open` : ''}</p></div>{project && <Badge tone="purple">{project.category}</Badge>}</div>
            <div className="team-members">{members.map((member) => <StudentCard key={member.id} student={member} />)}</div>
            {project && skillAnalysis && <section className="team-skill-analysis" aria-label={`${project.title} team skill analysis`}>
              <div className="skill-analysis-heading"><div><h4>Team skill coverage</h4><p>Compared with the project’s required skills.</p></div><Badge tone={skillAnalysis.covered.length === project.requiredSkills.length ? 'green' : 'orange'}>{skillAnalysis.covered.length}/{project.requiredSkills.length} covered</Badge></div>
              {project.requiredSkills.length ? <div className="skill-coverage-grid">
                <SkillCoverageColumn title="Covered" items={skillAnalysis.covered} tone="covered" />
                <SkillCoverageColumn title="Partially covered" items={skillAnalysis.partiallyCovered} tone="partial" />
                <SkillCoverageColumn title="Missing" items={skillAnalysis.missing} tone="missing" />
              </div> : <p className="coverage-empty">No required skills listed for this project.</p>}
            </section>}
          </article>
        })}</div> : <EmptyState title="Your team starts here" description="Find a project or invite a teammate to begin building together." />}
      </section>

      <section className="content-panel inbox-panel">
        <div className="section-heading"><div><h2>Invitations for you</h2><p>Accept an invitation to join a project team.</p></div><Badge>{incomingInvitations.length} pending</Badge></div>
        {incomingInvitations.length ? incomingInvitations.map(renderApplication) : <p className="inbox-empty">No invitations right now. Your next good collaboration could be just around the corner.</p>}
      </section>

      <section className="content-panel inbox-panel">
        <div className="section-heading"><div><h2>Project applications</h2><p>Review students who would like to join your projects.</p></div><Badge>{incomingApplications.length} pending</Badge></div>
        {incomingApplications.length ? incomingApplications.map(renderApplication) : <p className="inbox-empty">No pending project applications.</p>}
      </section>

      <div className="team-activity-grid">
        <section className="content-panel inbox-panel">
          <div className="section-heading"><div><h2>Invitations you sent</h2><p>Keep track of teammates you’ve invited.</p></div></div>
          {sentInvitations.length ? sentInvitations.map((application) => {
            const invitee = getStudent(application.studentId)
            const project = getProject(application.projectId)
            if (!invitee || !project) return null
            return <div className="status-row" key={application.id}><span>{invitee.name} · {project.title}</span><Badge tone={application.status === 'accepted' ? 'green' : application.status === 'rejected' ? 'orange' : 'default'}>{application.status}</Badge>{application.status === 'pending' && <Button variant="secondary" disabled={project.spots <= 0} onClick={() => acceptApplication(application.id)}>{project.spots <= 0 ? 'Team full' : 'Simulate acceptance'}</Button>}</div>
          }) : <p className="inbox-empty">You haven’t sent any invitations yet.</p>}
        </section>
        <section className="content-panel inbox-panel">
          <div className="section-heading"><div><h2>Your applications</h2><p>Projects you’ve asked to join.</p></div></div>
          {myApplications.length ? myApplications.map((application) => {
            const project = getProject(application.projectId)
            if (!project) return null
            return <div className="status-row" key={application.id}><span>{project.title}</span><Badge tone={application.status === 'accepted' ? 'green' : application.status === 'rejected' ? 'orange' : 'default'}>{application.status}</Badge></div>
          }) : <p className="inbox-empty">You haven’t applied to a project yet. <Link to="/find-teammates">Find a project <ArrowUpRight size={13} /></Link></p>}
        </section>
      </div>
    </>
  )
}
