import { profile } from '../data/profile'
import { PixelImage } from './PixelImage'
import { StatsPanel } from './StatsPanel'
import type { PortfolioStats } from '../hooks/usePortfolioStats'

export function ProfilePanel({ stats }: { stats: PortfolioStats }) {
  return (
    <section className="nl-panel nl-profile">
      <header className="nl-panel__title">USER PROFILE</header>
      <div className="nl-profile__grid">
        <PixelImage src={profile.portrait} alt={`${profile.displayName} portrait`} className="nl-profile__photo" />

        <div className="nl-profile__info">
          <h1 className="nl-profile__name">{profile.firstName} {profile.lastName}</h1>
          <div className="nl-profile__meta">
            <div>
              User ID: <strong>{profile.userId}</strong>
            </div>
            <div>Member Since: {profile.memberSince}</div>
            <div>
              Status: <span className="nl-badge">[ ONLINE ]</span>
            </div>
          </div>

          <blockquote className="nl-quote">"{profile.tagline}"</blockquote>

          <dl className="nl-profile__fields">
            <div>
              <dt>LOCATION</dt>
              <dd>{profile.locationShort}</dd>
            </div>
            <div>
              <dt>OCCUPATION</dt>
              <dd>{profile.occupation.toUpperCase()}</dd>
            </div>
            <div>
              <dt>DOMAIN</dt>
              <dd>{profile.domain}</dd>
            </div>
            <div>
              <dt>FOCUS</dt>
              <dd>{profile.focus}</dd>
            </div>
            <div>
              <dt>SPECIALIZATION</dt>
              <dd>{profile.specialization}</dd>
            </div>
          </dl>
        </div>

        <StatsPanel stats={stats} />
      </div>
    </section>
  )
}
