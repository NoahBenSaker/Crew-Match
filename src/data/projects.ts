import type { Project } from '../types'

export const projects: Project[] = [
  { id: '1', title: 'Campus Compass', description: 'Making campus life a little easier, one discovery at a time.', category: 'EdTech', requiredSkills: ['React Native', 'Maps', 'Community'], roles: ['Mobile developer', 'Community lead'], availability: '5–8 hours / week', members: 3, spots: 2, tags: ['React Native', 'Maps', 'Community'], color: 'lavender' },
  { id: '2', title: 'Greenroom', description: 'A better way to make everyday choices more sustainable.', category: 'Climate', requiredSkills: ['Impact', 'Mobile app', 'Research'], roles: ['Climate researcher', 'Product designer'], availability: 'Flexible', members: 2, spots: 3, tags: ['Impact', 'Mobile app', 'Early stage'], color: 'mint' },
  { id: '3', title: 'Study Buddy AI', description: 'Personalized study plans that actually fit your life.', category: 'AI & Learning', requiredSkills: ['AI', 'Education', 'Web'], roles: ['ML engineer', 'UX researcher'], availability: '3–5 hours / week', members: 4, spots: 1, tags: ['AI', 'Education', 'Web'], color: 'peach' },
]
