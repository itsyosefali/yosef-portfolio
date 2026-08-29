import { projects, getProject } from '../data/projects'
import { PixelImage } from '../components/PixelImage'
import { Panel } from '../components/Panel'

export function ProjectsView({
  projectId,
  onOpen,
  onBack,
}: {
  projectId?: string
  onOpen: (id: string) => void
  onBack: () => void
}) {
  const project = projectId ? getProject(projectId) : undefined

  if (project) {
    return (
      <Panel title={`PROJECT RECORD :: ${project.id}`} className="nl-page">
        <div className="nl-record">
          <div className="nl-record__row">
            <span>NAME:</span>
            <strong>{project.name}</strong>
          </div>
          <div className="nl-record__row">
            <span>STATUS:</span>
            <span className="nl-badge">[ {project.status} ]</span>
          </div>
          <div className="nl-record__row">
            <span>CATEGORY:</span>
            <span>{project.category}</span>
          </div>
          <div className="nl-record__row">
            <span>DATE:</span>
            <span>{project.date}</span>
          </div>

          <div className="nl-record__block">
            <div className="nl-record__label">TECHNOLOGIES:</div>
            <ul className="nl-record__list">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>

          <div className="nl-record__block">
            <div className="nl-record__label">DESCRIPTION:</div>
            <p>{project.description}</p>
          </div>

          {project.architecture ? (
            <div className="nl-record__block">
              <div className="nl-record__label">ARCHITECTURE:</div>
              <p>{project.architecture}</p>
            </div>
          ) : null}

          {project.image ? (
            <div className="nl-record__block">
              <div className="nl-record__label">PROJECT SCREENSHOT</div>
              <PixelImage src={project.image} alt={`${project.name} screenshot`} />
            </div>
          ) : null}

          <div className="nl-record__links">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noreferrer" className="nl-btn">
                [GITHUB]
              </a>
            ) : null}
            {project.href ? (
              <a href={project.href} target="_blank" rel="noreferrer" className="nl-btn">
                [LIVE DEMO]
              </a>
            ) : null}
            <button type="button" className="nl-btn" onClick={onBack}>
              [BACK]
            </button>
          </div>
        </div>
      </Panel>
    )
  }

  return (
    <Panel title="YOSEFNET :: PROJECT DATABASE" className="nl-page">
      <div className="nl-db-table" role="table">
        <div className="nl-db-table__head" role="row">
          <span role="columnheader">PROJECT ID</span>
          <span role="columnheader">STATUS</span>
          <span role="columnheader">CATEGORY</span>
          <span role="columnheader">NAME</span>
        </div>
        <div className="nl-db-table__rule" />
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            className="nl-db-table__row"
            role="row"
            onClick={() => onOpen(p.id)}
          >
            <span>{p.id}</span>
            <span>[{p.status}]</span>
            <span>{p.category}</span>
            <span>{p.name}</span>
          </button>
        ))}
      </div>
      <p className="nl-hint">{projects.length} RECORDS · SELECT A ROW TO OPEN</p>
    </Panel>
  )
}
