import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Student } from '../../types'
import type { StudentMatch } from '../../engine/matching'
import Badge from './Badge'
import Button from './Button'

export default function StudentCard({ student, score, reasons, actionLabel, onAction, actionDisabled = false }: {
  student: Student
  score?: number
  reasons?: StudentMatch['reasons']
  actionLabel?: string
  onAction?: () => void
  actionDisabled?: boolean
}) {
  const avatarClass = student.id === 'current-user' ? 'avatar-me' : `avatar-${student.id}`
  return (
    <article className="student-card">
      <div className={`avatar ${avatarClass}`}><span>{student.avatar}</span>{student.online && <i />}</div>
      <div className="student-info">
        <div className="student-title"><h3>{student.name}</h3>{score !== undefined && <span className="match-score">{score}% match</span>}</div>
        <p>{student.role}</p>
        <div className="school-line"><MapPin size={13} />{student.school}</div>
        <div className="tag-row">{student.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}</div>
        {reasons && <ul className="match-reasons">{reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>}
      </div>
      {onAction && <Button variant="secondary" className="connect-button" onClick={onAction} disabled={actionDisabled}>{actionLabel ?? 'Connect'} <ArrowUpRight size={14} /></Button>}
    </article>
  )
}
