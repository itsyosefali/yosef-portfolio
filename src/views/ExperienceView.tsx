import { experience } from '../data/experience'
import { Panel } from '../components/Panel'

export function ExperienceView() {
  return (
    <Panel title="YOSEFNET :: EMPLOYMENT DATABASE" className="nl-page">
      <div className="nl-exp-list">
        {experience.map((job) => (
          <article key={job.id} className="nl-exp-record">
            <div className="nl-exp-record__id">
              {job.id}
              <span className="nl-badge">[ {job.status} ]</span>
            </div>
            <div className="nl-dash-rule" />
            <div className="nl-record__row">
              <span>ORGANIZATION:</span>
              <strong>{job.organization}</strong>
            </div>
            {job.location ? (
              <div className="nl-record__row">
                <span>LOCATION:</span>
                <span>{job.location}</span>
              </div>
            ) : null}
            <div className="nl-record__row">
              <span>POSITION:</span>
              <span>{job.position}</span>
            </div>
            <div className="nl-record__row">
              <span>DOMAIN:</span>
              <span>{job.domain}</span>
            </div>
            <div className="nl-record__row">
              <span>DATES:</span>
              <span>{job.dates}</span>
            </div>
            <div className="nl-record__block">
              <div className="nl-record__label">RESPONSIBILITIES:</div>
              <ol className="nl-record__numbered">
                {job.responsibilities.map((item, i) => (
                  <li key={item}>
                    <span className="nl-record__num">[{String(i + 1).padStart(2, '0')}]</span> {item}
                  </li>
                ))}
              </ol>
            </div>
            {job.selectedWork?.length ? (
              <div className="nl-record__block">
                <div className="nl-record__label">SELECTED WORK:</div>
                <ul className="nl-record__list">
                  {job.selectedWork.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </Panel>
  )
}
