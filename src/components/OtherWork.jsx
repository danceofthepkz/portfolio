import { useState } from 'react'
import { otherWork } from '../data/details.js'

// Renders `code` spans written with backticks in the copy.
function withCode(text) {
  return text.split('`').map((part, i) =>
    i % 2 ? (
      <code key={i} className="rounded-sm border border-ink/30 bg-paper px-1 font-code text-[0.82em]">
        {part}
      </code>
    ) : (
      part
    ),
  )
}

export default function OtherWork() {
  const [open, setOpen] = useState(false)
  return (
    <section className="mx-auto max-w-5xl px-5 pb-14" aria-label={otherWork.title}>
      <div className="paper-card">
        <h2>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="other-work-panel"
            onClick={() => setOpen((o) => !o)}
            className="flex w-full cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-left sm:px-5"
          >
            <span className="font-display text-lg font-semibold">{otherWork.title}</span>
            <span className="font-mono text-[0.7rem] text-ink-soft">{otherWork.hint}</span>
            <span
              aria-hidden="true"
              className="ml-auto flex h-6 w-6 items-center justify-center rounded-[4px] border-[1.5px] border-ink font-mono text-sm leading-none"
            >
              {open ? '−' : '+'}
            </span>
          </button>
        </h2>
        <div
          id="other-work-panel"
          className="grid transition-[grid-template-rows] duration-300 ease-out"
          style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
        >
          <div className="overflow-hidden" inert={open ? undefined : ''}>
            <ul className="grid gap-5 border-t border-ink/15 px-4 py-4 sm:px-5 md:grid-cols-2">
              {otherWork.items.map((item) => (
                <li key={item.title}>
                  <h3 className="font-display text-base font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{withCode(item.text)}</p>
                  {item.table && (
                    <table className="mt-3 w-full border-t border-ink/60 text-left text-sm text-ink">
                      <thead>
                        <tr>
                          {item.table.head.map((h) => (
                            <th key={h} className="py-1.5 pr-3 font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {item.table.rows.map((r) => (
                          <tr key={r[0]} className="border-t border-ink/20">
                            <td className="py-1.5 pr-3 font-code text-[0.92em]">{r[0]}</td>
                            <td className="py-1.5 pr-3 font-code text-[0.92em]">{r[1]}</td>
                            <td className="py-1.5">{r[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {item.link && (
                    <a href={item.link.href} target="_blank" rel="noreferrer" className="ink-button mt-3 inline-block">
                      {item.link.label} ↗
                    </a>
                  )}
                  {item.image && (
                    <figure className="mt-3">
                      <a href={`${import.meta.env.BASE_URL}${item.image.src}`} target="_blank" rel="noreferrer">
                        <img
                          src={`${import.meta.env.BASE_URL}${item.image.src}`}
                          alt={item.image.alt}
                          loading="lazy"
                          className="w-full border border-ink/30"
                        />
                      </a>
                      <figcaption className="mt-1 text-xs text-ink-soft">{item.image.caption}</figcaption>
                    </figure>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
