import { projects } from '../data/content.js'
import ProjectCard from './ProjectCard.jsx'

const FULL_ROW = new Set(['thesis', 'scampilot'])

export default function ProjectGrid({ matchIds, isAll, accent, nudgedId, onOpen }) {
  const matches = new Set(matchIds)
  // Matching cards first, each side keeping its original order.
  const ordered = isAll
    ? projects
    : [...projects.filter((p) => matches.has(p.id)), ...projects.filter((p) => !matches.has(p.id))]

  const small = ordered.filter((p) => !FULL_ROW.has(p.id))
  const smallCount = small.length
  const lastSmall = small[small.length - 1]?.id

  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-16 px-5 pb-10">
      <h2 className="font-display text-2xl font-semibold">Projects</h2>
      <div className="mt-5 grid grid-flow-row-dense grid-cols-1 gap-6 md:grid-cols-2">
        {ordered.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            accent={accent}
            state={isAll ? 'neutral' : matches.has(p.id) ? 'match' : 'dim'}
            nudge={nudgedId === p.id}
            onOpen={onOpen}
            // the thesis and ScamPilot cards hold full interfaces and take a full row each;
            // the last of the remaining three is laid out side by side so the grid finishes flush
            featured={FULL_ROW.has(p.id)}
            wide={p.id === lastSmall && smallCount % 2 === 1}
          />
        ))}
      </div>
    </section>
  )
}
