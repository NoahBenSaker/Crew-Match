import type { Student } from '../types'

export const CURRENT_USER_ID = 'current-user'

export const currentUser: Student = {
  id: CURRENT_USER_ID,
  name: 'Jordan Davis',
  role: 'Computer Science student',
  school: 'Stanford University',
  avatar: 'JD',
  skills: ['Product thinking', 'React', 'Figma'],
  expertise: [
    { name: 'Product thinking', description: 'Turn early ideas into clear, user-focused product directions.', level: 'Intermediate' },
    { name: 'React', description: 'Build reusable, responsive interfaces for web products.', level: 'Intermediate' },
    { name: 'Figma', description: 'Create user flows and prototypes to explore product ideas.', level: 'Intermediate' },
  ],
  interests: ['community', 'education', 'product design'],
  preferredRoles: ['Frontend developer', 'Product designer'],
  availabilityHoursPerWeek: 6,
  bio: 'I love the messy middle between a great idea and making it real. Usually thinking about community, creativity, and why campus coffee always tastes better after a brainstorm.',
}

export const students: Student[] = [
  { id: '1', name: 'Sofia Chen', role: 'Product Designer', school: 'Stanford University', avatar: 'SC', skills: ['Figma', 'UX research', 'Prototyping'], interests: ['education', 'campus community', 'product design'], preferredRoles: ['Product designer', 'UX researcher'], availabilityHoursPerWeek: 6, online: true },
  { id: '2', name: 'Marcus Johnson', role: 'Full-stack Developer', school: 'UC Berkeley', avatar: 'MJ', skills: ['React', 'Node.js', 'Python'], interests: ['mobile apps', 'campus community', 'technology'], preferredRoles: ['Software developer', 'Mobile developer'], availabilityHoursPerWeek: 10, online: true },
  { id: '3', name: 'Priya Patel', role: 'Data Scientist', school: 'MIT', avatar: 'PP', skills: ['Machine learning', 'Python', 'SQL'], interests: ['AI', 'education', 'learning analytics'], preferredRoles: ['Data scientist', 'ML engineer'], availabilityHoursPerWeek: 7 },
  { id: '4', name: 'Leo Martinez', role: 'Marketing Strategist', school: 'UCLA', avatar: 'LM', skills: ['Growth', 'Branding', 'Content'], interests: ['marketing', 'community', 'entrepreneurship'], preferredRoles: ['Marketing strategist', 'Growth marketer'], availabilityHoursPerWeek: 4 },
  { id: '5', name: 'Amara Okafor', role: 'UX Researcher', school: 'Stanford University', avatar: 'AO', skills: ['User interviews', 'Accessibility', 'Figma'], interests: ['accessibility', 'campus', 'education'], preferredRoles: ['UX researcher', 'Accessibility specialist'], availabilityHoursPerWeek: 5, online: true },
  { id: '6', name: 'Ethan Kim', role: 'Mobile Developer', school: 'UC Berkeley', avatar: 'EK', skills: ['React Native', 'iOS', 'Firebase'], interests: ['mobile', 'education', 'technology'], preferredRoles: ['Mobile developer', 'Frontend developer'], availabilityHoursPerWeek: 8 },
  { id: '7', name: 'Nina Williams', role: 'Climate Researcher', school: 'UCLA', avatar: 'NW', skills: ['Sustainability', 'Research', 'Data analysis'], interests: ['climate', 'sustainability', 'community'], preferredRoles: ['Climate researcher', 'Impact strategist'], availabilityHoursPerWeek: 5, online: true },
  { id: '8', name: 'Omar Hassan', role: 'Product Manager', school: 'MIT', avatar: 'OH', skills: ['Product strategy', 'Agile', 'Communication'], interests: ['education', 'entrepreneurship', 'product'], preferredRoles: ['Product manager', 'Project lead'], availabilityHoursPerWeek: 6 },
]
