import type { PortfolioStats } from '../hooks/usePortfolioStats'

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="nl-stats__row">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

export function StatsPanel({ stats }: { stats: PortfolioStats }) {
  return (
    <aside className="nl-stats" aria-label="Profile statistics">
      <div className="nl-stats__title">STATS</div>
      <div className="nl-stats__rule" />
      <StatRow label="Projects:" value={String(stats.projects).padStart(2, '0')} />
      <StatRow label="Years Active:" value={`${stats.yearsActive}+`} />
      <StatRow label="Technologies:" value={String(stats.technologies)} />
      <StatRow
        label="GitHub Repos:"
        value={stats.githubRepos === null ? (stats.loading ? '..' : '—') : String(stats.githubRepos)}
      />
    </aside>
  )
}
