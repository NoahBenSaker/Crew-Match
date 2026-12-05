import { Search } from 'lucide-react'

export default function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="empty-state"><div><Search size={22} /></div><h3>{title}</h3><p>{description}</p></div>
}
