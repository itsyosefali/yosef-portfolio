import { featuredProjects } from '../data/projects'
import { networkNodes } from '../data/network'
import { usePortfolioStats } from '../hooks/usePortfolioStats'
import { NetworkPanel } from '../components/NetworkPanel'
import { ProfilePanel } from '../components/ProfilePanel'
import { ProjectRecord } from '../components/ProjectRecord'
import { Panel } from '../components/Panel'

export function HomeView({
  onOpenProject,
  onViewProjects,
  onViewNetwork,
}: {
  onOpenProject: (id: string) => void
  onViewProjects: () => void
  onViewNetwork: () => void
}) {
  const stats = usePortfolioStats()
  const recent = featuredProjects.slice(0, 4)

  return (
    <div className="nl-home">
      <ProfilePanel stats={stats} />
      <div className="nl-home__split">
        <Panel
          title="RECENT PROJECTS"
          className="nl-home__projects"
          footer={
            <button type="button" className="nl-link-btn" onClick={onViewProjects}>
              VIEW ALL PROJECTS ▸
            </button>
          }
        >
          {recent.map((project, i) => (
            <div key={project.id}>
              <ProjectRecord project={project} onOpen={onOpenProject} />
              {i < recent.length - 1 ? <div className="nl-dash-rule" /> : null}
            </div>
          ))}
        </Panel>
        <Panel
          title={`NETWORK (${networkNodes.length})`}
          className="nl-home__network"
          footer={
            <button type="button" className="nl-link-btn" onClick={onViewNetwork}>
              VIEW ALL CONNECTIONS ▸
            </button>
          }
        >
          <NetworkPanel limit={3} />
        </Panel>
      </div>
    </div>
  )
}
