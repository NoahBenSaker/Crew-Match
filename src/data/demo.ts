import type { Application, Team } from '../types'

export const activity = [
  { initials: 'SC', name: 'Sofia Chen', action: 'joined your project', target: 'Campus Compass', time: '12 min ago', color: 'violet' },
  { initials: 'MJ', name: 'Marcus Johnson', action: 'sent you a message', target: '“Hey! I’d love to chat about the app…”', time: '1 hour ago', color: 'blue' },
  { initials: 'PP', name: 'Priya Patel', action: 'liked your project', target: 'Campus Compass', time: '3 hours ago', color: 'peach' },
]

export const applications: Application[] = [
  { id: 'application-1', type: 'project_application', projectId: '1', studentId: '6', message: 'I would love to help build the mobile experience for campus navigation.', status: 'pending', createdAt: '2026-12-03T10:00:00.000Z' },
  { id: 'application-2', type: 'project_application', projectId: '2', studentId: '7', message: 'I have experience researching sustainable campus programs.', status: 'accepted', createdAt: '2026-12-02T14:30:00.000Z' },
  { id: 'application-3', type: 'project_application', projectId: '3', studentId: '3', message: 'I can help build and evaluate the machine learning features.', status: 'pending', createdAt: '2026-12-04T09:15:00.000Z' },
  { id: 'invitation-1', type: 'team_invitation', projectId: '1', studentId: 'current-user', fromStudentId: '2', message: 'Want to join us on Campus Compass? We could use your product perspective.', status: 'pending', createdAt: '2026-12-04T12:00:00.000Z' },
]

export const teams: Team[] = [
  { id: 'team-1', projectId: '1', name: 'Campus Compass Crew', memberIds: ['1', '2', '5'], createdAt: '2026-11-20T12:00:00.000Z' },
  { id: 'team-2', projectId: '2', name: 'Greenroom Crew', memberIds: ['3', '7'], createdAt: '2026-11-25T12:00:00.000Z' },
]
