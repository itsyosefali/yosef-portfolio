import { NetworkPanel } from '../components/NetworkPanel'
import { Panel } from '../components/Panel'
import { networkNodes } from '../data/network'

export function NetworkView() {
  return (
    <Panel title={`YOSEFNET :: NETWORK DIRECTORY (${networkNodes.length})`} className="nl-page">
      <p className="nl-hint">Public professional nodes only. No fabricated contacts.</p>
      <NetworkPanel />
    </Panel>
  )
}
