import { useRef, useState } from 'react'
import { offTheClock } from '../data/details.js'

const INK = '#262320'
const line = { fill: 'none', stroke: INK, strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }

// Tiny motif for each city stamp, drawn in a 40 x 30 box.
const MOTIFS = {
  // skyline
  Shanghai: (
    <path d="M3 27V17h5v10M10 27V11h4v16M16 27V20h3M21 27V6l2-4 2 4v21M27 27V14h5v13M34 27V19h3v8M1 27h38" {...line} />
  ),
  // river wave
  Nanchang: (
    <path d="M2 11q4.5-5 9 0t9 0 9 0 9 0M2 18q4.5-5 9 0t9 0 9 0 9 0M2 25q4.5-5 9 0t9 0 9 0 9 0" {...line} />
  ),
  // flower
  Guangzhou: (
    <g {...line}>
      <circle cx="20" cy="14" r="3" />
      <path d="M20 11c-2-5 2-8 0-9 4 1 4 6 0 9zM23 14c5-2 8 2 9 0-1 4-6 4-9 0zM20 17c2 5-2 8 0 9-4-1-4-6 0-9zM17 14c-5 2-8-2-9 0 1-4 6-4 9 0z" />
      <path d="M20 26v3" />
    </g>
  ),
  // arch
  Lille: <path d="M5 28V14a15 13 0 0 1 30 0v14M11 28V15a9 8 0 0 1 18 0v13M2 28h36M5 14h6M29 14h6" {...line} />,
}

const STAMPS = [
  { city: 'Shanghai', color: '#4A6FA5' },
  { city: 'Nanchang', color: '#4C7C6B' },
  { city: 'Guangzhou', color: '#D96B43' },
  { city: 'Lille', color: '#F7E7A9' },
]

function Stamp({ city, color }) {
  return (
    <svg viewBox="0 0 64 72" className="w-full" role="img" aria-label={`${city} stamp`}>
      {/* perforated edge */}
      <rect x="3" y="3" width="58" height="66" fill="#FFFDF9" stroke={INK} strokeWidth="3" strokeDasharray="0.1 5" strokeLinecap="round" />
      <rect x="3" y="3" width="58" height="66" fill="#FFFDF9" />
      <rect x="8" y="8" width="48" height="42" fill={`${color}33`} stroke={INK} strokeWidth="1.3" />
      <g transform="translate(12 14)">{MOTIFS[city]}</g>
      <text x="32" y="62" textAnchor="middle" className="font-mono" fontSize="7.5" fill={INK}>
        {city}
      </text>
    </svg>
  )
}

// A real photo when the card has one; otherwise a framed placeholder with a light sketch.
function PhotoFrame({ label, photo, children }) {
  const [failed, setFailed] = useState(false)
  if (photo && !failed) {
    return (
      <div className="relative">
        <img
          src={`${import.meta.env.BASE_URL}${photo.src}`}
          alt={photo.alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="aspect-[4/3] w-full border-[1.5px] border-ink object-cover"
          style={{ objectPosition: photo.position }}
        />
        {/* hand-written tag whose arrow tip sits at (marker.x, marker.y), in % of the frame */}
        {photo.marker && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-full flex-col items-center"
            style={{ left: `${photo.marker.x}%`, top: `${photo.marker.y}%` }}
          >
            <span className="-rotate-3 border-[1.5px] border-ink bg-sticky px-1.5 py-0.5 font-hand text-xs font-semibold leading-tight text-ink shadow-[1.5px_1.5px_0_rgba(38,35,32,0.35)]">
              {photo.marker.label}
            </span>
            <svg viewBox="0 0 16 18" width="16" height="18" className="-mt-px">
              <path d="M8 1c1 5-1 9 0 14M3.500 10.500l4.500 5.500 4.500-5.500" fill="none" stroke="#FFFDF9" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 1c1 5-1 9 0 14M3.500 10.500l4.500 5.500 4.500-5.500" fill="none" stroke="#262320" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </div>
    )
  }
  return (
    <div
      className="flex aspect-[4/3] items-center justify-center border border-ink/20 bg-paper"
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 120 90" className="h-full w-full opacity-60" aria-hidden="true">
        {children}
      </svg>
    </div>
  )
}

function StaffSketch() {
  return (
    <g {...line} stroke="#665E55" strokeWidth="1.1">
      {[30, 37, 44, 51, 58].map((y) => (
        <path key={y} d={`M14 ${y}q46-3 92 0`} />
      ))}
      <path d="M26 62c-5 0-6-6-1-8 6-2 7-12 2-20-3 6-2 14 1 22 1 4-1 6-2 6z" />
      <g fill="#665E55">
        <ellipse cx="50" cy="54" rx="3.6" ry="2.6" transform="rotate(-20 50 54)" />
        <ellipse cx="66" cy="47" rx="3.6" ry="2.6" transform="rotate(-20 66 47)" />
        <ellipse cx="84" cy="40" rx="3.6" ry="2.6" transform="rotate(-20 84 40)" />
      </g>
      <path d="M53.3 53V32M69.3 46V25M87.3 39V19M53.3 32l16-7" />
    </g>
  )
}

function LanternSketch() {
  return (
    <g {...line} stroke="#665E55" strokeWidth="1.1">
      {/* lantern */}
      <path d="M38 14v8M30 22h16M30 22c-10 8-10 26 0 34h16c10-8 10-26 0-34M38 22v34M33 22c-4 10-4 24 0 34M43 22c4 10 4 24 0 34M30 56h16M38 56v8M34 70l4-6 4 6" />
      {/* mooncake */}
      <path d="M68 58c0-5 8-8 17-8s17 3 17 8v7c0 5-8 8-17 8s-17-3-17-8z" />
      <path d="M68 58c0 5 8 8 17 8s17-3 17-8" />
      <path d="M79 56c2-2 10-2 12 0M85 53v6" />
      <circle cx="96" cy="26" r="9" />
    </g>
  )
}

function Tape({ className, color }) {
  return <span aria-hidden="true" className={`absolute h-4 w-12 ${className}`} style={{ background: `${color}99` }} />
}

// Photo viewer opened from a card. A native <dialog> gives Escape-to-close and keeps focus inside.
function Gallery({ dialogRef, title, photos }) {
  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title} photos`}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto max-h-[92vh] w-[min(94vw,64rem)] overflow-y-auto border border-ink/30 bg-card p-0 text-ink backdrop:bg-ink/70"
    >
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close photos"
            className="ink-button cursor-pointer !px-2"
          >
            <svg viewBox="0 0 14 14" width="13" height="13" aria-hidden="true">
              <path d="M2.5 2.5l9 9m0-9l-9 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="mt-4 gap-4 sm:columns-2 md:columns-3">
          {photos.map((ph) => (
            <figure key={ph.src} className="mb-4 break-inside-avoid">
              <img
                src={`${import.meta.env.BASE_URL}${ph.src}`}
                alt={ph.alt}
                loading="lazy"
                className="w-full border border-ink/30"
              />
              <figcaption className="mt-1 text-xs text-ink-soft">{ph.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </dialog>
  )
}

const TILT = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1']
const TAPE = ['#4A6FA5', '#4C7C6B', '#D96B43']

export default function OffTheClock() {
  const galleryRef = useRef(null)
  return (
    <section id="off-the-clock" className="mx-auto max-w-5xl scroll-mt-16 px-5 pb-16">
      <h2 className="font-display text-2xl font-semibold">{offTheClock.title}</h2>
      <p className="mt-1 font-hand text-sm text-ink-soft">{offTheClock.subtitle}</p>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {offTheClock.cards.map((card, i) => (
          <article
            key={card.id}
            className={`paper-card relative flex flex-col gap-3 p-4 transition-transform duration-300 ease-out hover:rotate-0 ${TILT[i]}`}
          >
            <Tape className="-top-2 -left-3 -rotate-[28deg]" color={TAPE[i]} />
            <Tape className="-top-2 -right-3 rotate-[28deg]" color={TAPE[i]} />

            {card.id === 'moves' && (
              <div className="mx-auto grid w-full max-w-[13.5rem] grid-cols-2 gap-2 py-1">
                {STAMPS.map((s) => (
                  <Stamp key={s.city} {...s} />
                ))}
              </div>
            )}
            {card.id === 'chorus' && (
              <PhotoFrame label="Photo placeholder: pencil-annotated sheet music" photo={card.photo}>
                <StaffSketch />
              </PhotoFrame>
            )}
            {card.id === 'scs' && (
              <PhotoFrame label="Photo placeholder: Mid-Autumn / Intercultural Center potluck" photo={card.photo}>
                <LanternSketch />
              </PhotoFrame>
            )}

            <div>
              <h3 className="font-display text-lg font-semibold leading-snug">{card.title}</h3>
              {card.sub && <p className="mt-0.5 font-mono text-[0.68rem] text-ink-soft">{card.sub}</p>}
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{card.caption}</p>
              {card.gallery && (
                <>
                  <button
                    type="button"
                    onClick={() => galleryRef.current?.showModal()}
                    className="ink-button mt-3 cursor-pointer"
                  >
                    Photos →
                  </button>
                  <Gallery dialogRef={galleryRef} title={card.title} photos={card.gallery} />
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
