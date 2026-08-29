import { useUptime } from '../hooks/useClock'

export function StatusBar({ startedAt }: { startedAt: number }) {
  const uptime = useUptime(startedAt)
  return (
    <div className="nl-statusbar" role="contentinfo">
      <span>CONNECTED TO YOSEFNET</span>
      <span>UPTIME: {uptime}</span>
      <span>SESSION: ACTIVE</span>
    </div>
  )
}
