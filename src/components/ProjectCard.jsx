import { TOYS } from './toys/index.js'

export default function ProjectCard({ project, state, accent, nudge, wide, featured, onOpen }) {
  // state: 'neutral' (All Projects) | 'match' | 'dim'
  const Toy = TOYS[project.id]
  const match = state === 'match'
  return (
    <article
      id={`project-${project.id}`}
      className={`paper-card flex scroll-mt-20 flex-col gap-4 p-4 transition-[opacity,border-color,box-shadow] duration-300 sm:p-5 ${
        state === 'dim' ? 'opacity-50 hover:opacity-100 focus-within:opacity-100' : ''
      } ${nudge ? 'card-nudge' : ''} ${wide ? 'md:col-span-2 md:flex-row md:items-start md:gap-6' : ''} ${featured ? 'md:col-span-2' : ''}`}
      style={match ? { borderColor: accent, borderWidth: 2, boxShadow: `4px 4px 0 ${accent}55` } : undefined}
    >
      <div className={wide ? 'md:w-1/2 md:shrink-0' : ''}>
        <Toy />
      </div>
      <div className={`flex flex-1 flex-col ${wide ? 'md:self-stretch' : ''}`}>
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-ink/70 px-1.5 py-0.5 font-mono text-[0.68rem] text-ink-soft"
            >
              {tag}
            </li>
          ))}
        </ul>
        <h3 className="mt-3 font-display text-xl font-semibold leading-snug">
          <button
            type="button"
            onClick={() => onOpen(project.id)}
            className="cursor-pointer text-left decoration-[1.5px] underline-offset-4 hover:underline"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.summary}</p>
        <div className="mt-auto pt-4">
          <button type="button" onClick={() => onOpen(project.id)} className="ink-button cursor-pointer">
            Read details →
          </button>
        </div>
      </div>
    </article>
  )
}
