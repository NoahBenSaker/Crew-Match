interface ProjectAnalysisInput {
  title: string
  description: string
  requiredSkills: string[]
  roles: string[]
}

export interface ProjectAnalysisResult {
  summary: string
  missingSkills: string[]
  suggestedRoles: string[]
}

const skillSuggestions = [
  { label: 'User research', aliases: ['user research', 'research', 'interviews'] },
  { label: 'Accessibility', aliases: ['accessibility', 'inclusive design'] },
  { label: 'Machine learning', aliases: ['machine learning', 'ml', 'artificial intelligence', 'ai'] },
  { label: 'Data privacy', aliases: ['data privacy', 'privacy', 'security'] },
  { label: 'Mobile development', aliases: ['mobile development', 'mobile app', 'ios', 'android', 'react native'] },
  { label: 'Sustainability research', aliases: ['sustainability', 'climate', 'environment'] },
  { label: 'Impact measurement', aliases: ['impact measurement', 'impact', 'analytics'] },
  { label: 'Content strategy', aliases: ['content strategy', 'content', 'writing'] },
  { label: 'Growth analytics', aliases: ['growth analytics', 'growth', 'marketing'] },
  { label: 'Product strategy', aliases: ['product strategy', 'product management', 'strategy'] },
]

const roleSuggestions = [
  { label: 'UX researcher', aliases: ['ux researcher', 'user researcher', 'researcher'] },
  { label: 'Accessibility specialist', aliases: ['accessibility specialist', 'accessibility'] },
  { label: 'Machine learning engineer', aliases: ['machine learning engineer', 'ml engineer', 'ai engineer'] },
  { label: 'Data scientist', aliases: ['data scientist', 'data science'] },
  { label: 'Mobile developer', aliases: ['mobile developer', 'ios developer', 'android developer'] },
  { label: 'Climate researcher', aliases: ['climate researcher', 'sustainability researcher'] },
  { label: 'Impact strategist', aliases: ['impact strategist', 'impact lead'] },
  { label: 'Content strategist', aliases: ['content strategist', 'copywriter', 'writer'] },
  { label: 'Growth marketer', aliases: ['growth marketer', 'marketing strategist'] },
  { label: 'Product manager', aliases: ['product manager', 'project manager'] },
]

const topicRules = [
  { keywords: ['ai', 'machine learning', 'personalized', 'recommendation'], skills: ['Machine learning', 'Data privacy'], roles: ['Machine learning engineer', 'Data scientist'] },
  { keywords: ['app', 'mobile', 'ios', 'android'], skills: ['Mobile development', 'Accessibility'], roles: ['Mobile developer', 'UX researcher'] },
  { keywords: ['climate', 'sustainab', 'environment', 'green'], skills: ['Sustainability research', 'Impact measurement'], roles: ['Climate researcher', 'Impact strategist'] },
  { keywords: ['community', 'campus', 'student', 'education', 'study'], skills: ['User research', 'Accessibility'], roles: ['UX researcher', 'Product manager'] },
  { keywords: ['market', 'launch', 'growth', 'brand'], skills: ['Content strategy', 'Growth analytics'], roles: ['Content strategist', 'Growth marketer'] },
]

function findMissingSuggestions(
  suggestions: string[],
  catalog: typeof skillSuggestions,
  providedValues: string[],
): string[] {
  const provided = providedValues.map((value) => value.trim().toLowerCase()).filter(Boolean)

  return suggestions.filter((suggestion) => {
    const aliases = catalog.find((item) => item.label === suggestion)?.aliases ?? [suggestion.toLowerCase()]
    return !provided.some((value) => aliases.some((alias) => value.includes(alias) || alias.includes(value)))
  })
}

export function analyzeProject(input: ProjectAnalysisInput): ProjectAnalysisResult {
  const projectText = `${input.title} ${input.description}`.toLowerCase()
  const relevantRules = topicRules.filter((rule) =>
    rule.keywords.some((keyword) => projectText.includes(keyword)),
  )
  const rules = relevantRules.length > 0
    ? relevantRules
    : [{ skills: ['User research', 'Product strategy'], roles: ['UX researcher', 'Product manager'] }]
  const proposedSkills = [...new Set(rules.flatMap((rule) => rule.skills))]
  const proposedRoles = [...new Set(rules.flatMap((rule) => rule.roles))]
  const missingSkills = findMissingSuggestions(proposedSkills, skillSuggestions, input.requiredSkills)
  const suggestedRoles = findMissingSuggestions(proposedRoles, roleSuggestions, input.roles)

  return {
    summary: missingSkills.length || suggestedRoles.length
      ? 'Based on your project description, these capabilities could round out your crew.'
      : 'Your listed skills and roles already cover the areas this project may need.',
    missingSkills,
    suggestedRoles,
  }
}
