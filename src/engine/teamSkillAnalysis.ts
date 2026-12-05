import type { Project, Student } from '../types'
import { getSkillMatchStrength } from './matching'

export interface SkillCoverageItem {
  skill: string
  memberNames: string[]
}

export interface TeamSkillAnalysis {
  covered: SkillCoverageItem[]
  partiallyCovered: SkillCoverageItem[]
  missing: SkillCoverageItem[]
}

export function analyzeTeamSkills(project: Project, members: Student[]): TeamSkillAnalysis {
  const analysis: TeamSkillAnalysis = {
    covered: [],
    partiallyCovered: [],
    missing: [],
  }

  for (const requiredSkill of project.requiredSkills) {
    const memberStrengths = members.map((member) => ({
      name: member.name,
      strength: Math.max(
        0,
        ...member.skills.map((skill) => getSkillMatchStrength(requiredSkill, skill)),
      ),
    }))
    const coverageItem = {
      skill: requiredSkill,
      memberNames: memberStrengths.filter((member) => member.strength > 0).map((member) => member.name),
    }

    if (memberStrengths.some((member) => member.strength === 1)) {
      analysis.covered.push(coverageItem)
    } else if (memberStrengths.some((member) => member.strength > 0)) {
      analysis.partiallyCovered.push(coverageItem)
    } else {
      analysis.missing.push(coverageItem)
    }
  }

  return analysis
}
