/**
 * Structured portfolio data exports for future MCP server exposure.
 *
 * Planned MCP tools:
 *   get_profile()
 *   get_projects()
 *   get_project(id)
 *   get_experience()
 *   get_skills()
 *   get_network()
 */

export { profile, specializations, languages, education, leadership, getYearsActive } from './profile'
export {
  projects,
  featuredProjects,
  getProject,
  getPublicProjectCount,
  type Project,
  type ProjectStatus,
} from './projects'
export { experience, getExperience, type ExperienceRecord } from './experience'
export {
  skillDiagnostics,
  skillGroups,
  getTechnologyCount,
  renderBar,
  type SkillBar,
  type SkillCategory,
} from './skills'
export { networkNodes, type NetworkNode } from './network'

import { profile } from './profile'
import { projects, getProject } from './projects'
import { experience } from './experience'
import { skillDiagnostics, skillGroups } from './skills'
import { networkNodes } from './network'

/** MCP-shaped accessors — keep signatures stable for a future MCP server. */
export const portfolioApi = {
  get_profile: () => profile,
  get_projects: () => projects,
  get_project: (id: string) => getProject(id) ?? null,
  get_experience: () => experience,
  get_skills: () => ({ diagnostics: skillDiagnostics, groups: skillGroups }),
  get_network: () => networkNodes,
}

export type PortfolioApi = typeof portfolioApi
