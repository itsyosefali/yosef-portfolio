import { profile } from '../data/profile'
import { formatStamp, useClock } from '../hooks/useClock'

export function SystemTitleBar() {
  const now = useClock()
  return (
    <div className="nl-titlebar" role="banner">
      <span className="nl-titlebar__left">
        {profile.networkName} [ver. {profile.version}] - THE DEVELOPER INFORMATION NETWORK
      </span>
      <span className="nl-titlebar__right" aria-live="polite">
        {formatStamp(now)}
      </span>
    </div>
  )
}
