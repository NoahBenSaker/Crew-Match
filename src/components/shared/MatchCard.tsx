import { Sparkles } from 'lucide-react'
import type { StudentMatch } from '../../engine/matching'

export default function MatchCard({ match }: { match: StudentMatch }) {
  return <article className="match-card"><div className={`avatar avatar-${match.student.id}`}><span>{match.student.avatar}</span></div><div><h3>{match.student.name}</h3><p>{match.student.role}</p></div><span className="match-score"><Sparkles size={13} />{match.score}%</span></article>
}
