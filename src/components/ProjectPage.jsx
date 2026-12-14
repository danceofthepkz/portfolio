import { projects } from '../data/content.js'
import { details } from '../data/details.js'

export const projectHref = (id) => `#/p/${id}`

// Full-width image (screenshot, chart or photo) with a caption.
function Figure({ src, alt, caption }) {
  return (
    <figure>
      <img
        src={`${import.meta.env.BASE_URL}${src}`}
        alt={alt}
        loading="lazy"
        className="w-full border border-ink/40 bg-white"
      />
      <figcaption className="mt-1.5 text-[0.82rem] leading-snug text-ink-soft">{caption}</figcaption>
    </figure>
  )
}

// One project on its own page: header, the write-up, then every image at full column width.
export default function ProjectPage({ projectId }) {
  const index = projects.findIndex((p) => p.id === projectId)
  const project = projects[index]
  const d = details[projectId]
  const prev = projects[index - 1]
  const next = projects[index + 1]
  const images = [...(d.media?.src ? [d.media] : []), ...(d.figures ?? []), ...(d.photos ?? [])]

  return (
    <article className="mx-auto max-w-3xl px-5 pt-8 pb-16">
      <a href={`#project-${project.id}`} className="text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline">
        ← All projects
      </a>

      <ul className="mt-6 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-sm border border-ink/70 px-1.5 py-0.5 text-[0.78rem] text-ink-soft">
            {tag}
          </li>
        ))}
      </ul>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.4rem]">
        {project.title}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-ink-soft">{d.role}</p>

      {(d.links || d.status) && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {d.links?.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="ink-button inline-block">
              {l.label} ↗
            </a>
          ))}
          {d.status && <span className="text-sm text-ink-soft">{d.status}</span>}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 border-t border-ink/60 pt-8">
        <p className="text-xl font-medium leading-relaxed text-ink">{d.wondered}</p>
        <p className="text-[1.05rem] leading-relaxed text-ink">{d.did}</p>
        <p className="text-[1.05rem] leading-relaxed text-ink">{d.surprised}</p>
      </div>

      {images.length > 0 && (
        <div className="mt-10 flex flex-col gap-8">
          {images.map((f) => (
            <Figure key={f.src} {...f} />
          ))}
        </div>
      )}

      <nav aria-label="Other projects" className="mt-14 flex justify-between gap-6 border-t border-ink/60 pt-5 text-sm">
        {prev ? (
          <a href={projectHref(prev.id)} className="max-w-[45%] underline-offset-4 hover:underline">
            ← {prev.title}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={projectHref(next.id)} className="max-w-[45%] text-right underline-offset-4 hover:underline">
            {next.title} →
          </a>
        )}
      </nav>
    </article>
  )
}
