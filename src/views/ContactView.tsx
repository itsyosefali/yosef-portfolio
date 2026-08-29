import { profile } from '../data/profile'
import { Panel } from '../components/Panel'

export function ContactView() {
  return (
    <Panel title="YOSEFNET :: COMMUNICATION TERMINAL" className="nl-page">
      <div className="nl-contact">
        <p className="nl-hint">&gt; OPENING COMMUNICATION TERMINAL...</p>
        <div className="nl-contact__channels">
          <a className="nl-contact__row" href={`mailto:${profile.email}`}>
            <span>EMAIL</span>
            <span>{profile.email}</span>
            <span className="nl-badge">[ READY ]</span>
          </a>
          <a className="nl-contact__row" href={profile.githubUrl} target="_blank" rel="noreferrer">
            <span>GITHUB</span>
            <span>{profile.github}</span>
            <span className="nl-badge">[ ONLINE ]</span>
          </a>
          <a className="nl-contact__row" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            <span>LINKEDIN</span>
            <span>{profile.linkedin}</span>
            <span className="nl-badge">[ ONLINE ]</span>
          </a>
          <a className="nl-contact__row" href={profile.portfolioUrl} target="_blank" rel="noreferrer">
            <span>PORTFOLIO</span>
            <span>{profile.portfolio}</span>
            <span className="nl-badge">[ ONLINE ]</span>
          </a>
        </div>
        <p className="nl-hint">Location: {profile.locationShort}</p>
      </div>
    </Panel>
  )
}
