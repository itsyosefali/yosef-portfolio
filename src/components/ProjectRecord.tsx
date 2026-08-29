import type { Project } from '../data/projects'

export function ProjectRecord({
  project,
  onOpen,
}: {
  project: Project
  onOpen?: (id: string) => void
}) {
  return (
    <article className="nl-project-record">
      <button type="button" className="nl-project-record__head" onClick={() => onOpen?.(project.id)}>
        <span className="nl-project-record__date">{project.date}</span>
        <span className="nl-project-record__name">{project.name}</span>
        <span className="nl-badge">[ {project.status} ]</span>
      </button>
      <p className="nl-project-record__desc">{project.description}</p>
      <div className="nl-project-record__tags">{project.tags.join(' • ')}</div>
    </article>
  )
}
