import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { getPublicProjectCount } from '../data/projects'
import { getTechnologyCount } from '../data/skills'
import { getYearsActive } from '../data/profile'

export type PortfolioStats = {
  projects: number
  githubRepos: number | null
  technologies: number
  yearsActive: number
  loading: boolean
}

export function usePortfolioStats(): PortfolioStats {
  const [githubRepos, setGithubRepos] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch(`https://api.github.com/users/${profile.githubUser}`)
        if (!res.ok) throw new Error('github')
        const data = (await res.json()) as { public_repos?: number }
        if (!cancelled && typeof data.public_repos === 'number') {
          setGithubRepos(data.public_repos)
        }
      } catch {
        if (!cancelled) setGithubRepos(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  return {
    projects: getPublicProjectCount(),
    githubRepos,
    technologies: getTechnologyCount(),
    yearsActive: getYearsActive(),
    loading,
  }
}
