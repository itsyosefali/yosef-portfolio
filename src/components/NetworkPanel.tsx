import { networkNodes } from '../data/network'

function NodeGlyph({ icon }: { icon: string }) {
  return (
    <div className="nl-node-avatar" aria-hidden>
      {icon === 'github' ? 'GH' : icon === 'linkedin' ? 'IN' : icon === 'globe' ? 'YN' : 'ORG'}
    </div>
  )
}

export function NetworkPanel({ limit }: { limit?: number }) {
  const nodes = limit ? networkNodes.slice(0, limit) : networkNodes
  return (
    <div className="nl-network-list">
      {nodes.map((node) => (
        <a
          key={node.id}
          href={node.href}
          target="_blank"
          rel="noreferrer"
          className="nl-network-item"
        >
          <NodeGlyph icon={node.icon} />
          <div className="nl-network-item__body">
            <div className="nl-network-item__name">{node.name}</div>
            <div className="nl-network-item__handle">{node.handle}</div>
            <div className="nl-network-item__role">{node.role}</div>
          </div>
          <span className="nl-badge nl-badge--sm">[{node.status}]</span>
        </a>
      ))}
    </div>
  )
}
