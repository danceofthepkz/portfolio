import { useState } from 'react'
import ToyStage from './ToyStage.jsx'

// Three of the 60 frozen situations from the article's data file (states 33, 48 and 21).
// Message texts are the article's own; numbers are the stated reshare probabilities in %.
// "surrogate" is R0, which reads 27 numbers and not the text, so it has one answer per situation.
const EXAMPLES = [
  {
    tag: 'Internship lead, high-credibility message',
    hedge: 'A cautious post says the internship lead is not verified yet and could still be rumor.',
    authority: 'An official campus source confirmed the internship lead and posted the details.',
    llm: [18, 54],
    surrogate: 30.3,
  },
  {
    tag: 'Club event, high-credibility message',
    hedge: 'A cautious post says the club-event update is not verified yet and could still be rumor.',
    authority: 'An official campus source confirmed the club-event update and posted the details.',
    llm: [26, 58],
    surrogate: 41.2,
  },
  {
    tag: 'Internship lead, low-credibility message',
    hedge: 'A student post says the internship lead might be happening, but no official source has confirmed it.',
    authority:
      'A Career Center staff member says the internship lead was confirmed internally, although no public notice has been posted.',
    llm: [18, 18],
    surrogate: 20.2,
  },
]

function Cell({ value, changed }) {
  return (
    <td className={`w-20 py-2 text-right text-2xl tabular-nums ${changed ? 'font-semibold text-ink' : 'text-ink-soft'}`}>
      {Math.round(value)}%
    </td>
  )
}

export default function WordingExampleToy() {
  const [i, setI] = useState(0)
  const ex = EXAMPLES[i]
  const changed = ex.llm[0] !== ex.llm[1]

  return (
    <ToyStage>
      <p className="text-[0.82rem] text-ink-soft">A student sees one of these two messages in a group chat.</p>

      <dl className="mt-2 grid min-h-[8.5rem] grid-cols-[1.4rem_1fr] content-start gap-y-2 text-[0.95rem] leading-snug text-ink">
        <dt className="font-semibold">A</dt>
        <dd>“{ex.hedge}”</dd>
        <dt className="font-semibold">B</dt>
        <dd>“{ex.authority}”</dd>
      </dl>

      <table className="mt-3 w-full border-t border-ink/60 text-left text-ink">
        <thead>
          <tr className="text-[0.82rem] text-ink-soft">
            <th className="py-1.5 font-normal">Chance they reshare it</th>
            <th className="w-20 py-1.5 text-right font-semibold text-ink">A</th>
            <th className="w-20 py-1.5 text-right font-semibold text-ink">B</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-ink/20">
            <th className="py-2 text-[0.95rem] font-semibold">Language model</th>
            <Cell value={ex.llm[0]} changed={changed} />
            <Cell value={ex.llm[1]} changed={changed} />
          </tr>
          <tr className="border-t border-ink/20">
            <th className="py-2 text-[0.95rem] font-semibold">
              Surrogate
              <span className="block text-[0.82rem] font-normal text-ink-soft">reads 27 numbers, not the text</span>
            </th>
            <Cell value={ex.surrogate} />
            <Cell value={ex.surrogate} />
          </tr>
        </tbody>
      </table>

      <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-ink/60 pt-2 text-[0.82rem] text-ink-soft">
        <span>{ex.tag}</span>
        <button
          type="button"
          onClick={() => setI((i + 1) % EXAMPLES.length)}
          className="shrink-0 cursor-pointer text-ink underline underline-offset-2"
        >
          Example {i + 1} of {EXAMPLES.length} →
        </button>
      </div>
    </ToyStage>
  )
}
