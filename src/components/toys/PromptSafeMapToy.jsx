import { useState } from 'react'
import ToyStage from './ToyStage.jsx'

// A small slice of the real PromptSafe Data-Flow Map (the ID verification feature).
// Colors follow the system's stylesheet; all text comes from its built-in sample walkthrough.
const INK = '#2b2e2a'
const STATED = '#4a4d48'
const CORAL = '#c8553a'
const REMOVED = '#b9b7ae'
const GREEN = '#3f5a33'
const MAP_BG = '#eef0e7'
const CARD_LINE = '#e3e4dc'

const NODE_H = 38
const LEFT = { x: 1, y: 82, w: 96, name: 'Women users', sub: 'people using the app' }
const MID = { x: 114, y: 82, w: 98, name: 'ID verification', sub: 'selfie + photo ID' }

const FLOWS = [
  {
    id: 'verify',
    node: { x: 276, y: 24, w: 118, name: 'Verification service', sub: 'outside company' },
    from: [212, 94],
    sentence: 'Your app sends her selfie and ID to an outside verification service.',
    rules: [{ kind: 'Property', text: 'Service returns yes or no' }],
  },
  {
    id: 'file',
    node: { x: 276, y: 82, w: 118, name: 'File storage', sub: 'selfies, ID photos' },
    from: [212, 101],
    sentence: 'Your app keeps her selfie and ID photo in file storage.',
    undecided: 'How long the photos are kept',
    decision: {
      op: 'Mitigate',
      tag: '+ rule',
      rule: { kind: 'Property', text: 'Delete right after she is verified' },
      change: 'Kept: not decided → deleted after verification',
      reason: "Once she's verified we don't need the photo anymore.",
    },
  },
  {
    id: 'team',
    node: { x: 276, y: 140, w: 118, name: 'Your team', sub: 'could see ID photos', subAfter: 'no access' },
    from: [212, 108],
    sentence: "Someone on your team can open a woman's ID photo.",
    undecided: 'Whether your team needs to see it at all',
    decision: {
      op: 'Remove',
      tag: 'Removed',
      change: 'Your team → no access',
      reason: 'The service gives us a yes or no. Nobody on our team should look at IDs.',
    },
  },
]

function Node({ n, feature, halo, sub }) {
  return (
    <g>
      {halo && <rect x={n.x - 4} y={n.y - 4} width={n.w + 8} height={NODE_H + 8} rx="9" fill="none" stroke="#c9d6c0" strokeWidth="4" />}
      <rect
        x={n.x}
        y={n.y}
        width={n.w}
        height={NODE_H}
        rx="6"
        fill="#fff"
        stroke={feature ? INK : '#d3d4cb'}
        strokeWidth={feature ? 2 : 1}
      />
      <text x={n.x + n.w / 2} y={n.y + 16} textAnchor="middle" fontSize="11" fontWeight="600" fill={INK}>
        {n.name}
      </text>
      <text x={n.x + n.w / 2} y={n.y + 29} textAnchor="middle" fontSize="9" fill="#6f716a">
        {sub ?? n.sub}
      </text>
    </g>
  )
}

function Tag({ x, y, label, color, fill }) {
  const w = label.length * 5 + 12
  return (
    <g>
      <rect x={x - w / 2} y={y - 7.5} width={w} height="15" rx="5" fill={fill} stroke={color} strokeWidth="1" />
      <text x={x} y={y + 3} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={color}>
        {label}
      </text>
    </g>
  )
}

export default function PromptSafeMapToy() {
  const [after, setAfter] = useState(false)
  const [selId, setSelId] = useState('file')
  const sel = FLOWS.find((f) => f.id === selId)
  const selDecision = after ? sel.decision : null

  return (
    <ToyStage>
      <div className="flex justify-end">
        <div className="inline-flex rounded-full border bg-white p-0.5 text-[0.72rem]" style={{ borderColor: CARD_LINE }} role="group" aria-label="Map state">
          {['Before deciding', 'After deciding'].map((label, i) => {
            const on = after === (i === 1)
            return (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={() => setAfter(i === 1)}
                className="cursor-pointer rounded-full px-3 py-1 transition-colors"
                style={on ? { background: INK, color: '#fff' } : { color: INK }}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-2 rounded-2xl p-2" style={{ background: MAP_BG }}>
        <svg viewBox="-6 0 410 188" className="w-full" role="group" aria-label="Data-flow map for ID verification">
          <defs>
            <marker id="ps-head" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto">
              <path d="M0 0L10 5L0 10z" fill={STATED} />
            </marker>
            <marker id="ps-head-off" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto">
              <path d="M0 0L10 5L0 10z" fill={REMOVED} />
            </marker>
          </defs>

          <text x={LEFT.x + LEFT.w / 2} y="11" textAnchor="middle" fontSize="8.5" fill="#6f716a">Comes from</text>
          <text x={MID.x + MID.w / 2} y="11" textAnchor="middle" fontSize="8.5" fill="#6f716a">Your app</text>
          <text x="335" y="11" textAnchor="middle" fontSize="8.5" fill="#6f716a">Goes to</text>

          <path d="M97 101H112" stroke={STATED} strokeWidth="1.5" markerEnd="url(#ps-head)" />
          <Node n={LEFT} />
          <Node n={MID} feature halo />

          {FLOWS.map((f) => {
            const on = f.id === selId
            const gone = after && f.decision?.op === 'Remove'
            const [x1, y1] = f.from
            const x2 = f.node.x - 2
            const y2 = f.node.y + NODE_H / 2
            const mx = (x1 + x2) / 2
            const my = (y1 + y2) / 2
            const select = () => setSelId(f.id)
            return (
              <g
                key={f.id}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={f.sentence}
                onClick={select}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    select()
                  }
                }}
                className="cursor-pointer outline-none focus-visible:[&_rect]:stroke-[#3c5a8a]"
              >
                <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="transparent" strokeWidth="16" />
                <path
                  d={`M${x1} ${y1}L${x2} ${y2}`}
                  stroke={gone ? REMOVED : STATED}
                  strokeWidth={on && !gone ? 2.6 : 1.5}
                  strokeDasharray={gone ? '4 3' : undefined}
                  markerEnd={gone ? 'url(#ps-head-off)' : 'url(#ps-head)'}
                />
                <Node n={f.node} halo={on} sub={after ? f.node.subAfter : undefined} />
                {!after && f.undecided && (
                  <g>
                    <circle cx={mx} cy={my} r="7.5" fill={CORAL} />
                    <text x={mx} y={my + 3.5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">?</text>
                  </g>
                )}
                {after && f.decision && (
                  <Tag
                    x={mx}
                    y={my}
                    label={f.decision.tag}
                    color={gone ? CORAL : GREEN}
                    fill={gone ? '#fbe9e4' : '#e9efe1'}
                  />
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <div className="mt-2 min-h-[10.5rem] rounded-2xl border bg-white p-3" style={{ borderColor: CARD_LINE, color: INK }} aria-live="polite">
        <p className="text-[0.62rem] uppercase tracking-[0.12em] text-[#6f716a]">Selected flow</p>
        <p className="mt-1 text-[0.86rem] font-semibold leading-snug">{sel.sentence}</p>

        {[...(sel.rules ?? []), ...(selDecision?.rule ? [{ ...selDecision.rule, isNew: true }] : [])].map((r) => (
          <p
            key={r.text}
            className="mt-2 flex items-baseline gap-1.5 rounded-lg px-2 py-1 text-[0.76rem] leading-snug"
            style={{ background: r.isNew ? '#e3ead9' : '#f1f2ec' }}
          >
            <b>{r.kind}</b>
            <span className="flex-1">{r.text}</span>
            {r.isNew && <b className="text-[0.66rem]" style={{ color: GREEN }}>New</b>}
          </p>
        ))}

        {!after && sel.undecided && (
          <p className="mt-2 flex items-center gap-1.5 text-[0.76rem] leading-snug">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[0.62rem] font-bold text-white" style={{ background: CORAL }}>
              ?
            </span>
            <span>
              <span style={{ color: CORAL }}>Not decided</span> · {sel.undecided}
            </span>
          </p>
        )}

        {selDecision && (
          <div className="mt-2 rounded-xl px-2.5 py-2 text-[0.76rem] leading-snug" style={{ background: '#e3ead9' }}>
            <p>
              Your decision <b className="text-[0.86rem]">{selDecision.op}</b>
            </p>
            <p className="mt-0.5">{selDecision.change}</p>
            <p className="mt-0.5 italic">“{selDecision.reason}”</p>
          </div>
        )}
      </div>
    </ToyStage>
  )
}
