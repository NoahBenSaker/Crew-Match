import { createContext, useContext, useState, type ReactNode } from 'react'
import { projects as initialProjects } from '../data/projects'
import { currentUser as initialCurrentUser, students as initialStudents } from '../data/students'
import { applications as initialApplications, teams as initialTeams } from '../data/demo'
import type { Application, ApplicationStatus, Project, Student, Team } from '../types'

interface AppContextValue {
  projects: Project[]
  students: Student[]
  currentUser: Student
  updateCurrentUser: (student: Student) => void
  isAuthenticated: boolean
  authenticate: () => void
  signOut: () => void
  applications: Application[]
  teams: Team[]
  addProject: (project: Omit<Project, 'id'>) => Project
  addStudent: (student: Student) => void
  addApplication: (application: Pick<Application, 'type' | 'projectId' | 'studentId' | 'fromStudentId' | 'message'>) => void
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void
  acceptApplication: (applicationId: string) => void
  createTeam: (team: Omit<Team, 'id' | 'createdAt'>) => void
  addTeamMember: (teamId: string, studentId: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState(initialProjects)
  const [students, setStudents] = useState(initialStudents)
  const [currentUser, setCurrentUser] = useState(initialCurrentUser)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [applications, setApplications] = useState(initialApplications)
  const [teams, setTeams] = useState(initialTeams)

  const authenticate = () => setIsAuthenticated(true)
  const signOut = () => setIsAuthenticated(false)

  const addProject = (project: Omit<Project, 'id'>) => {
    const createdProject = { ...project, id: crypto.randomUUID() }
    setProjects((current) => [createdProject, ...current])
    setTeams((current) => [{
      id: crypto.randomUUID(),
      projectId: createdProject.id,
      name: `${createdProject.title} Crew`,
      memberIds: [currentUser.id],
      createdAt: new Date().toISOString(),
    }, ...current])
    return createdProject
  }
  const addStudent = (student: Student) => {
    setStudents((current) => [...current, student])
  }
  const addApplication = (application: Pick<Application, 'type' | 'projectId' | 'studentId' | 'fromStudentId' | 'message'>) => {
    setApplications((current) => [
      ...current,
      { ...application, id: crypto.randomUUID(), status: 'pending', createdAt: new Date().toISOString() },
    ])
  }
  const updateApplicationStatus = (applicationId: string, status: ApplicationStatus) => {
    setApplications((current) => current.map((application) =>
      application.id === applicationId ? { ...application, status } : application,
    ))
  }
  const createTeam = (team: Omit<Team, 'id' | 'createdAt'>) => {
    setTeams((current) => [...current, { ...team, id: crypto.randomUUID(), createdAt: new Date().toISOString() }])
  }
  const addTeamMember = (teamId: string, studentId: string) => {
    const team = teams.find((item) => item.id === teamId)
    const project = team && projects.find((item) => item.id === team.projectId)
    if (!team || !project || project.spots <= 0 || team.memberIds.includes(studentId)) return

    setTeams((current) => current.map((item) =>
      item.id === teamId ? { ...item, memberIds: [...item.memberIds, studentId] } : item,
    ))
    setProjects((current) => current.map((project) =>
      project.id === team.projectId
        ? { ...project, members: project.members + 1, spots: project.spots - 1 }
        : project,
    ))
  }
  const acceptApplication = (applicationId: string) => {
    const application = applications.find((item) => item.id === applicationId)
    if (!application || application.status !== 'pending') return
    const project = projects.find((item) => item.id === application.projectId)
    if (!project || project.spots <= 0) return

    setApplications((current) => current.map((item) =>
      item.id === applicationId ? { ...item, status: 'accepted' } : item,
    ))

    const team = teams.find((item) => item.projectId === application.projectId)
    if (team) {
      addTeamMember(team.id, application.studentId)
      return
    }

    const teamId = crypto.randomUUID()
    setTeams((current) => [...current, {
      id: teamId,
      projectId: project.id,
      name: `${project.title} Crew`,
      memberIds: [application.studentId],
      createdAt: new Date().toISOString(),
    }])
    setProjects((current) => current.map((item) =>
      item.id === project.id
        ? { ...item, members: item.members + 1, spots: item.spots - 1 }
        : item,
    ))
  }

  return (
    <AppContext.Provider value={{
      projects,
      students,
      currentUser,
      updateCurrentUser: setCurrentUser,
      isAuthenticated,
      authenticate,
      signOut,
      applications,
      teams,
      addProject,
      addStudent,
      addApplication,
      updateApplicationStatus,
      acceptApplication,
      createTeam,
      addTeamMember,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
