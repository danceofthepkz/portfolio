import { useState } from 'react'
import ToyStage from './ToyStage.jsx'

// 2024 report estimates ($B / yr) at the baseline assumptions:
// 10% of evicted households enter homelessness/shelter (Hennepin), 77-day average stay (Hao et al.).
// Categories scale with the rate; Emergency Shelter also scales with the length of stay.
// Foster care uses the calculator's 22-month (1.83 yr) average stay: 1.67 x 1.83 = 3.06.
// Encampments follow the calculator's fixed formula (7.6M x 0.5% x $2,089), so they do not move with the sliders.
const BASE_RATE = 10
const BASE_STAY = 77
const CATEGORIES = [
  { label: 'Emergency Shelter', base: 3.55, byStay: true },
  { label: 'Juvenile Delinquency', base: 2.02 },
  { label: 'Inpatient Hospital (Adults)', base: 1.79 },
  { label: 'Foster Care (22-mo avg stay)', base: 3.06 },
  { label: 'ER Care (Adults + Children)', base: 0.78 },
  { label: 'City Encampments', base: 0.08, fixed: true },
]

function Lock({ open }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="#FFFDF9" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 11h13c.6 0 1 .4 1 1v7.5c0 .6-.4 1-1 1h-13c-.6 0-1-.4-1-1V12c0-.6.4-1 1-1z" />
      <path d={open ? 'M8 11V7.5C8 5 9.8 3.5 12 3.5c1.6 0 3 .8 3.6 2.2' : 'M8 11V7.5C8 5 9.8 3.5 12 3.5S16 5 16 7.5V11'} />
      <path d="M12 15v2.2" />
    </svg>
  )
}

function Slider({ label, min, max, value, onChange, unit, lowNote, highNote }) {
  return (
    <label className="block">
      <span className="flex justify-between gap-2 font-mono text-[0.66rem] text-ink">
        <span>{label}</span>
        <span className="shrink-0 tabular-nums font-medium">{value}{unit}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        onClick={(e) => e.stopPropagation()}
        className="toy-range mt-1 w-full"
      />
      <span className="flex justify-between gap-2 font-mono text-[0.58rem] text-ink-soft">
        <span>{min}{unit} ({lowNote})</span>
        <span className="text-right">{max}{unit} ({highNote})</span>
      </span>
    </label>
  )
}

export default function EvictionAssumptionsToy() {
  const [open, setOpen] = useState(false)
  const [rate, setRate] = useState(BASE_RATE)
  const [stay, setStay] = useState(BASE_STAY)

  const rows = CATEGORIES.map((c) => ({
    ...c,
    value: c.base * (c.fixed ? 1 : rate / BASE_RATE) * (c.byStay ? stay / BASE_STAY : 1),
  }))
  const total = rows.reduce((s, c) => s + c.value, 0)
  // Bars share one scale that grows with the largest category.
  const scale = Math.max(4, ...rows.map((c) => c.value))

  function fold(e) {
    e.stopPropagation()
    setOpen(false)
    setRate(BASE_RATE)
    setStay(BASE_STAY)
  }

  return (
    <ToyStage>
      <div className={`flex flex-col rounded-[4px] bg-ink text-card transition-[padding] duration-300 ${open ? 'gap-1 p-3' : 'flex-1 items-center justify-center gap-3 p-4 text-center'}`}>
        <div className={`flex items-center gap-2 ${open ? '' : 'flex-col'}`}>
          <Lock open={open} />
          <p className="font-mono text-[0.68rem] uppercase tracking-wider text-card/70">Estimated Public Cost</p>
          <p className={`whitespace-nowrap font-display font-semibold tabular-nums ${open ? 'ml-auto text-xl' : 'text-3xl'}`} aria-live="polite">
            ${total.toFixed(1)}B <span className="font-mono text-xs font-normal text-card/70">/ yr</span>
          </p>
        </div>
        {!open && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setOpen(true)
            }}
            className="cursor-pointer rounded-[4px] border-[1.5px] border-card bg-ink px-3 py-1.5 font-mono text-[0.7rem] text-card transition-colors hover:bg-card hover:text-ink"
          >
            Inspect &amp; Edit Assumptions
          </button>
        )}
      </div>

      {/* unfolding panel */}
      <div className="grid transition-[grid-template-rows] duration-500 ease-out" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
        <div className="overflow-hidden" inert={open ? undefined : ''}>
          <div className="flex flex-col gap-1.5 pt-3">
            {rows.map((c) => (
              <div key={c.label}>
                <p className="flex justify-between gap-2 font-mono text-[0.64rem]">
                  <span className={c.byStay ? 'font-medium text-ink' : 'text-ink-soft'}>{c.label}</span>
                  <span className="shrink-0 tabular-nums text-ink">${c.value.toFixed(2)}B</span>
                </p>
                <div className="mt-0.5 h-2 rounded-[2px] bg-edge/60">
                  <div
                    className="h-full rounded-[2px] transition-[width] duration-200 ease-out"
                    style={{ width: `${(c.value / scale) * 100}%`, background: c.byStay ? '#D96B43' : '#665E55' }}
                  />
                </div>
              </div>
            ))}
            <p className="font-mono text-[0.58rem] text-ink-soft">
              Baseline: 2024 report estimates (10% · 77d). Drag to test sensitivity.
            </p>
          </div>

          <div className="mt-3 flex flex-col gap-3 border-t border-ink/15 pt-3">
            <Slider label="Evicted -> Homelessness/Shelter Rate" min={10} max={25} value={rate} onChange={setRate} unit="%" lowNote="Hennepin study, baseline" highNote="Robin Hood est." />
            <Slider label="Avg Shelter Stay" min={77} max={440} value={stay} onChange={setStay} unit=" days" lowNote="Hao et al., baseline" highNote="NYC MMR" />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[0.78rem] leading-snug text-ink">Change two literature assumptions—watch the total swing.</p>
            <button type="button" onClick={fold} className="ink-button cursor-pointer">Fold back</button>
          </div>
        </div>
      </div>
    </ToyStage>
  )
}
