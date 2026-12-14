import { profile } from '../data/content.js'

// Headshot in a tilted instant-photo frame. The file lives in public/photos/.
function Polaroid() {
  return (
    <figure className="w-40 shrink-0 rotate-3 border-[1.5px] border-ink bg-card p-2 pb-7 shadow-[3px_3px_0_#E5DEC9] sm:w-48">
      <img
        src={`${import.meta.env.BASE_URL}photos/headshot.jpg`}
        alt="Kangze Steven Peng, arms outstretched in front of a lake and mountains"
        className="aspect-square w-full border border-ink/30 object-cover"
      />
    </figure>
  )
}

// Turns [label](url) in the copy into links.
function withLinks(text) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return m ? (
      <a key={i} href={m[2]} target="_blank" rel="noreferrer" className="text-ink underline decoration-ink/40 underline-offset-2 hover:decoration-ink">
        {m[1]}
      </a>
    ) : (
      part
    )
  })
}

export default function Hero() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-16 px-5 pt-8 pb-6 sm:pt-10">
      <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
            {profile.heading}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-[1.05rem]">
            {profile.subcopy}
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-[1.05rem]">
            {withLinks(profile.advisors)}
          </p>
        </div>
        <Polaroid />
      </div>
    </section>
  )
}
