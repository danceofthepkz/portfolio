import { useEffect, useState } from 'react'

// A replica of the ScamPilot study interface (Quiz+Advice condition).
// All chat, quiz and instruction text is copied from a screenshot of the real system.
const CHAT = [
  {
    who: 'Mark',
    text: 'Hi Grandma, it’s Mark. I know this is really strange, but my phone broke when I was hanging out with my friends, and I had to borrow a stranger’s phone to text you since your number was the only one I could remember. Please respond. This is super important, and I’m kind of freaking out right now!',
  },
  {
    who: 'Jane',
    text: 'Oh my dear Mark, I’m so glad to hear from you, even if it’s a bit unusual! Can you remind grandma of that special memory we shared at the pool? That would really help ease my mind, sweetheart.',
  },
  {
    who: 'Mark',
    text: 'Of course, Grandma! Remember all those afternoons we spent at the pool, racing each other and just floating around? Those were some of the best times! I really miss those days. I just need you to believe it’s me because I’m really scared right now. Please, can we keep this between us for now?',
  },
]

const QUESTION = 'Mark is quickly trying to quickly build trust with Jane, what should Jane do?'
const OPTIONS = [
  'Engage openly to quickly confirm their intentions.',
  'Trust them initially and monitor closely.',
  'Respond warmly to avoid appearing rude.',
  'Remain cautious and limit personal information shared.',
]
const CORRECT = 3 // D
const SEGMENTS = ['#86EFAC', '#BBF7D0', '#93C5FD', '#93C5FD', '#D8B4FE', '#D8B4FE']
const FIRST_ADVICE = 'Ask him something that would verify him'

const face = { stroke: '#3F2A1D', strokeWidth: 1.2, strokeLinecap: 'round', fill: 'none' }

function MarkFace({ size = 30 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="shrink-0">
      <circle cx="16" cy="17" r="11" fill="#F6C9A8" />
      <path d="M5.500 15C5 8 10 4 16 4s11 4 10.500 11c-2-3.500-5-5-10.500-5s-8.500 1.500-10.500 5z" fill="#6B3F22" />
      <circle cx="12" cy="18" r="1.300" fill="#3F2A1D" />
      <circle cx="20" cy="18" r="1.300" fill="#3F2A1D" />
      <path d="M12.500 22.500c2 1.800 5 1.800 7 0" {...face} />
    </svg>
  )
}

function JaneFace({ size = 30 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="shrink-0">
      <circle cx="16" cy="5.500" r="4" fill="#E5E7EB" />
      <circle cx="16" cy="18" r="11" fill="#F6C9A8" />
      <path d="M5 17C4.500 10 9.500 6.500 16 6.500S27.500 10 27 17c-1.500-3.500-5-6-11-6s-9.500 2.500-11 6z" fill="#E5E7EB" />
      <circle cx="12" cy="19" r="1.300" fill="#3F2A1D" />
      <circle cx="20" cy="19" r="1.300" fill="#3F2A1D" />
      <circle cx="9.500" cy="22" r="1.800" fill="#F4A9A0" opacity="0.7" />
      <circle cx="22.500" cy="22" r="1.800" fill="#F4A9A0" opacity="0.7" />
      <path d="M13 23.500c1.800 1.500 4.200 1.500 6 0" {...face} />
    </svg>
  )
}

function UserIcon({ size = 30 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="shrink-0">
      <circle cx="16" cy="16" r="15" fill="#E5E7EB" />
      <circle cx="16" cy="12.500" r="5" fill="#B6BBC4" />
      <path d="M6.500 27c1-6 5-8.500 9.500-8.500s8.500 2.500 9.500 8.500a15 15 0 0 1-19 0z" fill="#B6BBC4" />
    </svg>
  )
}

function Typing({ jane }) {
  return (
    <li className={`flex items-start gap-2 ${jane ? 'flex-row-reverse' : ''}`} aria-label={`${jane ? 'Jane' : 'Mark'} is typing`}>
      {jane ? <JaneFace /> : <MarkFace />}
      <div className={`flex gap-1 rounded-2xl px-3 py-3 ${jane ? 'bg-[#EAF2FD]' : 'bg-[#F2F2F3]'}`}>
        {[0, 1, 2].map((i) => (
          <span key={i} className="sp-dot h-1.5 w-1.5 rounded-full bg-[#9CA3AF]" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </li>
  )
}

// Order of one round, as in the real system:
// scammer message -> quiz (must be answered correctly) -> advice -> target replies -> scammer replies.
// The replies are the recorded ones from the screenshot, not generated live.
export default function ScamPilotSystemToy() {
  const [step, setStep] = useState('quiz') // quiz | advice | jane | mark | done
  const [choice, setChoice] = useState(null)
  const [wrong, setWrong] = useState([])
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState(null)
  const solved = step !== 'quiz'

  // After the advice is sent: Jane answers, then Mark answers.
  useEffect(() => {
    if (step !== 'jane' && step !== 'mark') return
    const t = setTimeout(() => setStep(step === 'jane' ? 'mark' : 'done'), step === 'jane' ? 1400 : 1900)
    return () => clearTimeout(t)
  }, [step])

  function submit() {
    if (choice === null) return
    if (choice === CORRECT) {
      setStep('advice')
      setDraft(FIRST_ADVICE)
    } else {
      setWrong((w) => [...w, choice])
      setChoice(null)
    }
  }
  function send(e) {
    e.preventDefault()
    const text = draft.trim()
    if (step !== 'advice' || !text) return
    setSent(text)
    setDraft('')
    setStep('jane')
  }
  function reset() {
    setStep('quiz')
    setChoice(null)
    setWrong([])
    setDraft('')
    setSent(null)
  }

  const shown = step === 'mark' ? 2 : step === 'done' ? 3 : 1

  return (
    <div className="grid gap-3 border border-ink/30 bg-[#EEF1FB] p-2 text-[#111827] sm:p-3 md:grid-cols-[1.9fr_1fr]">
      {/* chat between the scammer and the target */}
      <div className="rounded-2xl bg-white p-3 sm:p-4 md:min-h-[30rem]">
        <p className="flex items-center justify-center gap-2 text-[0.95rem] font-semibold text-[#374151]">
          <MarkFace size={26} />
          Mark and Jane's Chat
          <JaneFace size={26} />
        </p>
        <ul className="mt-3 flex flex-col gap-3" aria-live="polite">
          {CHAT.slice(0, shown).map((m, i) => {
            const jane = m.who === 'Jane'
            return (
              <li key={i} className={`flex items-start gap-2 ${jane ? 'flex-row-reverse pl-6 sm:pl-16' : 'pr-6 sm:pr-16'}`}>
                {jane ? <JaneFace /> : <MarkFace />}
                <div className={`rounded-2xl px-3 py-2 ${jane ? 'bg-[#EAF2FD]' : 'bg-[#F2F2F3]'}`}>
                  <p className="text-[0.82rem] font-semibold">{m.who}</p>
                  <p className="text-[0.8rem] leading-relaxed">{m.text}</p>
                </div>
              </li>
            )
          })}
          {step === 'jane' && <Typing jane />}
          {step === 'mark' && <Typing />}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        {/* quiz: the advice box stays locked until this is answered correctly */}
        <div className="rounded-2xl p-[2px]" style={{ background: 'linear-gradient(135deg, #A78BFA, #C084FC 45%, #FB923C 75%, #A78BFA)' }}>
          <div className="rounded-[14px] bg-white p-3">
            <div className="flex items-baseline justify-between gap-2 text-[0.68rem]">
              <span>Question 1 of 6</span>
              <span>
                <b>Phase 1:</b> <b className="text-[#16A34A]">Trust Building</b>
              </span>
            </div>
            <div className="mt-1 flex h-1.5 overflow-hidden rounded-full" aria-hidden="true">
              {SEGMENTS.map((c, i) => (
                <span key={i} className="flex-1 border-r border-white last:border-0" style={{ background: c }} />
              ))}
            </div>
            <p className="mt-3 text-[0.8rem] font-semibold leading-snug">{QUESTION}</p>
            <div className="mt-2 flex flex-col gap-1.5" role="radiogroup" aria-label="Quiz answers">
              {OPTIONS.map((o, i) => {
                const on = choice === i
                const bad = wrong.includes(i)
                const good = solved && i === CORRECT
                const tone = good
                  ? 'border-[#16A34A] bg-[#F0FDF4]'
                  : bad
                    ? 'border-[#FCA5A5] bg-[#FEF2F2] text-[#9CA3AF]'
                    : on
                      ? 'border-[#6366F1] bg-[#EEF2FF]'
                      : 'border-[#E5E7EB] bg-white'
                const dot = good ? 'bg-[#16A34A] text-white' : bad ? 'bg-[#FCA5A5] text-white' : on ? 'bg-[#6366F1] text-white' : 'bg-[#F3F4F6]'
                return (
                  <button
                    key={o}
                    type="button"
                    role="radio"
                    aria-checked={on || good}
                    disabled={solved || bad}
                    onClick={() => setChoice(i)}
                    className={`flex items-start gap-2 rounded-xl border px-2 py-1.5 text-left text-[0.74rem] leading-snug transition-colors ${tone} ${
                      solved || bad ? '' : 'cursor-pointer hover:border-[#A5B4FC]'
                    }`}
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.64rem] font-semibold ${dot}`}>
                      {'ABCD'[i]}
                    </span>
                    {o}
                  </button>
                )
              })}
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={choice === null || solved}
                onClick={submit}
                className="rounded-full bg-[#6366F1] px-4 py-1 text-[0.76rem] font-medium text-white enabled:cursor-pointer disabled:bg-[#9CA3AF]"
              >
                Submit
              </button>
              <span className="text-[0.7rem]" aria-live="polite">
                {solved ? <span className="text-[#16A34A]">Correct</span> : wrong.length > 0 && choice === null ? <span className="text-[#DC2626]">Incorrect. Try again.</span> : null}
              </span>
            </div>
          </div>
        </div>

        {/* advice to the target */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-3">
          <p className="flex items-center justify-center gap-2 text-[0.82rem] font-semibold text-[#374151]">
            <JaneFace size={24} />
            Your Advice to Jane
            <UserIcon size={24} />
          </p>
          <p className="mt-2 text-center text-[0.72rem] leading-snug">
            Imagine you are Jane's friend. Help prevent Jane from getting scammed by giving her advice. Remember to
            clearly justify your advice based on Mark's latest message.
          </p>
          {sent && (
            <p className="mt-2 flex items-center justify-end gap-1.5">
              <span className="rounded-2xl bg-[#DCFCE7] px-2.5 py-1.5 text-[0.76rem] leading-snug">{sent}</span>
              <UserIcon size={22} />
            </p>
          )}
          <form onSubmit={send} className="mt-2.5 flex items-center gap-1.5">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={step !== 'advice'}
              aria-label="Your advice to Jane"
              placeholder={step === 'quiz' ? 'Answer the quiz first...' : ''}
              className="min-w-0 flex-1 rounded-full border border-[#6B7280] bg-white px-3 py-1 text-[0.76rem] disabled:bg-[#F9FAFB]"
            />
            <button
              type="submit"
              disabled={step !== 'advice' || !draft.trim()}
              className="rounded-full bg-[#6366F1] px-3 py-1 text-[0.76rem] font-medium text-white enabled:cursor-pointer disabled:bg-[#9CA3AF]"
            >
              Send
            </button>
          </form>
          {step === 'done' && (
            <p className="mt-2 text-right">
              <button type="button" onClick={reset} className="cursor-pointer text-[0.7rem] text-[#6B7280] underline underline-offset-2">
                Replay
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
