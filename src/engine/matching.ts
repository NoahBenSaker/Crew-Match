import type { Project, Student } from '../types'

export interface StudentMatch {
  student: Student
  score: number
  reasons: string[]
}

const weights = {
  skills: 0.4,
  availability: 0.2,
  interests: 0.2,
  roles: 0.2,
}

const experienceStrength: Record<NonNullable<Student['expertise']>[number]['level'], number> = {
  Beginner: 0.35,
  Intermediate: 0.65,
  Advanced: 0.85,
  Expert: 1,
}

const skillEquivalencies = [
  ['ai', 'artificial intelligence', 'machine learning', 'ml'],
  ['ux research', 'user research', 'user interviews'],
  ['accessibility', 'inclusive design'],
  ['sustainability', 'climate research', 'environmental research'],
  ['react native', 'mobile development', 'ios development', 'ios'],
]

const interestTopics: Record<string, string[]> = {
  education: ['education', 'edtech', 'learning', 'study', 'campus', 'student'],
  community: ['community', 'social', 'volunteer', 'people', 'local'],
  climate: ['climate', 'sustainability', 'sustainable', 'environment', 'green'],
  ai: ['ai', 'machine learning', 'ml', 'data science', 'personalization'],
  design: ['design', 'ux', 'user experience', 'accessibility', 'visual', 'prototyping'],
  mobile: ['mobile', 'app', 'ios', 'android'],
  business: ['marketing', 'growth', 'brand', 'entrepreneurship', 'product', 'startup'],
  technology: ['technology', 'software', 'development', 'react', 'web', 'coding'],
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

function containsTerm(text: string, term: string) {
  const normalizedText = normalize(text)
  const normalizedTerm = normalize(term)
  if (!normalizedTerm) return false
  if (normalizedTerm.includes(' ')) return ` ${normalizedText} `.includes(` ${normalizedTerm} `)
  return normalizedText.split(' ').includes(normalizedTerm)
}

function matchesRole(required: string, preferred: string) {
  const left = normalize(required)
  const right = normalize(preferred)
  return left === right || ` ${left} `.includes(` ${right} `) || ` ${right} `.includes(` ${left} `)
}

export function getSkillMatchStrength(required: string, offered: string) {
  const requiredSkill = normalize(required)
  const offeredSkill = normalize(offered)
  if (!requiredSkill || !offeredSkill) return 0
  if (requiredSkill === offeredSkill) return 1
  if (skillEquivalencies.some((group) =>
    group.includes(requiredSkill) && group.includes(offeredSkill),
  )) return 1

  const requiredWords = requiredSkill.split(' ')
  const offeredWords = offeredSkill.split(' ')
  const overlap = requiredWords.filter((word) => offeredWords.includes(word)).length
  return requiredWords.length ? overlap / requiredWords.length : 0
}

function getProjectHours(availability: string) {
  if (/flexible/i.test(availability)) return null
  const values = availability.match(/\d+/g)?.map(Number)
  if (!values?.length) return null
  return values.length > 1 ? (values[0] + values[1]) / 2 : values[0]
}

function formatHours(hours: number) {
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1)
}

function getProjectTopics(project: Project) {
  const projectText = [
    project.category,
    project.title,
    project.description,
    ...project.tags,
    ...project.requiredSkills,
  ].join(' ')

  return Object.entries(interestTopics)
    .filter(([, terms]) => terms.some((term) => containsTerm(projectText, term)))
    .map(([topic]) => topic)
}

function getStudentTopics(interests: string[]) {
  const interestText = interests.join(' ')
  return Object.entries(interestTopics)
    .filter(([, terms]) => terms.some((term) => containsTerm(interestText, term)))
    .map(([topic]) => topic)
}

function getProfileSkillStrength(profile: Student, requiredSkill: string) {
  return Math.max(0, ...profile.skills.map((skill) => {
    const detail = profile.expertise?.find((item) => normalize(item.name) === normalize(skill))
    return getSkillMatchStrength(requiredSkill, skill) * (detail ? experienceStrength[detail.level] : 1)
  }))
}

function getProfileFit(project: Project, student: Student, profile: Student) {
  const weightedGaps = project.requiredSkills.map((requiredSkill) => {
    const profileStrength = getProfileSkillStrength(profile, requiredSkill)
    const candidateStrength = Math.max(0, ...student.skills.map((skill) => getSkillMatchStrength(requiredSkill, skill)))
    return { weight: Math.max(0.25, 1 - profileStrength * 0.75), candidateStrength }
  })
  const totalGapWeight = weightedGaps.reduce((sum, item) => sum + item.weight, 0)
  const complementarySkillScore = totalGapWeight
    ? weightedGaps.reduce((sum, item) => sum + item.candidateStrength * item.weight, 0) / totalGapWeight
    : 1

  const sharedInterests = profile.interests.filter((interest) =>
    student.interests.some((candidateInterest) => getSkillMatchStrength(interest, candidateInterest) > 0),
  )
  const interestAffinity = profile.interests.length
    ? sharedInterests.length / profile.interests.length
    : 1

  return {
    score: complementarySkillScore * 0.7 + interestAffinity * 0.3,
    sharedInterests,
    coveredGaps: project.requiredSkills.filter((requiredSkill) =>
      getProfileSkillStrength(profile, requiredSkill) < 0.5
      && student.skills.some((skill) => getSkillMatchStrength(requiredSkill, skill) > 0),
    ),
  }
}

function matchStudent(project: Project, student: Student, profile?: Student): StudentMatch {
  const skillStrengths = project.requiredSkills.map((required) =>
    Math.max(0, ...student.skills.map((skill) => getSkillMatchStrength(required, skill))),
  )
  const skillMatches = project.requiredSkills.filter((_, index) => skillStrengths[index] > 0)
  const missingSkills = project.requiredSkills.filter((_, index) => skillStrengths[index] === 0)
  const skillScore = project.requiredSkills.length
    ? skillStrengths.reduce((sum, strength) => sum + strength, 0) / project.requiredSkills.length
    : 1

  const requiredHours = getProjectHours(project.availability)
  const availabilityScore = requiredHours === null || requiredHours === 0
    ? 1
    : Math.min(student.availabilityHoursPerWeek / requiredHours, 1)

  const projectTopics = getProjectTopics(project)
  const studentTopics = getStudentTopics(student.interests)
  const sharedInterests = projectTopics.filter((topic) => studentTopics.includes(topic))
  const interestScore = projectTopics.length
    ? sharedInterests.length / projectTopics.length
    : 1

  const roleMatches = project.roles.filter((required) =>
    student.preferredRoles.some((preferred) => matchesRole(required, preferred)),
  )
  const missingRoles = project.roles.filter((required) => !roleMatches.includes(required))
  const roleScore = project.roles.length
    ? roleMatches.length / project.roles.length
    : 1

  const projectScore = Math.round(100 * (
    skillScore * weights.skills
    + availabilityScore * weights.availability
    + interestScore * weights.interests
    + roleScore * weights.roles
  ))

  const profileFit = profile ? getProfileFit(project, student, profile) : null
  const score = profileFit
    ? Math.round(projectScore * 0.84 + profileFit.score * 100 * 0.16)
    : projectScore

  const reasons = [
    skillMatches.length
      ? `Skills match: ${skillMatches.join(', ')}`
      : `Skill gap: ${missingSkills.join(', ') || 'none listed'}`,
    requiredHours === null
      ? `Availability: ${student.availabilityHoursPerWeek} hours/week; project is flexible`
      : student.availabilityHoursPerWeek >= requiredHours
        ? `Availability: ${student.availabilityHoursPerWeek} hours/week meets the ${formatHours(requiredHours)}-hour commitment`
        : `Availability: ${student.availabilityHoursPerWeek} of ${formatHours(requiredHours)} hours/week`,
    sharedInterests.length
      ? `Shared interests: ${sharedInterests.join(', ')}`
      : 'No shared interests identified yet',
    roleMatches.length
      ? `Preferred role fits: ${roleMatches.join(', ')}`
      : `Role gap: ${missingRoles.join(', ') || 'none listed'}`,
  ]

  if (profileFit) {
    reasons.push(profileFit.coveredGaps.length
      ? `Team fit: brings skills you need, including ${profileFit.coveredGaps.join(', ')}`
      : profileFit.sharedInterests.length
        ? `Team fit: shares your interests in ${profileFit.sharedInterests.join(', ')}`
        : 'Team fit: balanced with your profile and project needs')
  }

  return { student, score, reasons }
}

export function matchStudentsToProject(project: Project, students: Student[], profile?: Student): StudentMatch[] {
  return students
    .map((student) => matchStudent(project, student, profile))
    .sort((left, right) => right.score - left.score || left.student.name.localeCompare(right.student.name))
}
