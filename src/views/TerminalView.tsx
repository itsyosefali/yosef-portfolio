import { Terminal } from '../components/Terminal'
import { Panel } from '../components/Panel'

export function TerminalView({ onReboot }: { onReboot: () => void }) {
  return (
    <Panel title="YOSEFNET :: COMMAND TERMINAL" className="nl-page nl-page--terminal" bodyClassName="nl-page__terminal-body">
      <Terminal onReboot={onReboot} />
    </Panel>
  )
}
