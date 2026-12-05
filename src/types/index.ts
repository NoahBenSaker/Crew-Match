export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'

export interface SkillExpertise {
  name: string
  description: string
  level: ExperienceLevel
}

export interface Student {
  id: string
  name: string
  role: string
  school: string
  avatar: string
  skills: string[]
  expertise?: SkillExpertise[]
  interests: string[]
  preferredRoles: string[]
  availabilityHoursPerWeek: number
  bio?: string
  online?: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  requiredSkills: string[]
  roles: string[]
  availability: string
  members: number
  spots: number
  tags: string[]
  color: string
}

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected'
export type ApplicationType = 'project_application' | 'team_invitation'

export interface Application {
  id: string
  type: ApplicationType
  projectId: string
  studentId: string
  fromStudentId?: string
  message: string
  status: ApplicationStatus
  createdAt: string
}

export interface Team {
  id: string
  projectId: string
  name: string
  memberIds: string[]
  createdAt: string
}
