import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import ProjectGrid from './components/ProjectGrid.jsx'
import ProjectPage, { projectHref } from './components/ProjectPage.jsx'
import OtherWork from './components/OtherWork.jsx'
import OffTheClock from './components/OffTheClock.jsx'
import Footer from './components/Footer.jsx'
import { ACCENTS, profile, projects } from './data/content.js'

// "#/p/<id>" is a project page; any other hash is the home page (and maybe a section on it).
function readRoute() {
  const hash = window.location.hash
  const id = hash.startsWith('#/p/') ? hash.slice(4) : null
  return { hash, projectId: projects.some((p) => p.id === id) ? id : null }
}
const openProject = (id) => {
  window.location.hash = projectHref(id)
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const home = useRef(null) // where the home page was when a project page was opened
  const current = useRef(route)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    const onHash = () => {
      // Runs before React re-renders, so the old page is still laid out.
      if (!current.current.projectId) home.current = { hash: current.current.hash, y: window.scrollY }
      setRoute(readRoute())
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // After the new page is in the DOM, put the reader in the right place.
  useLayoutEffect(() => {
    const was = current.current
    current.current = route
    const project = projects.find((p) => p.id === route.projectId)
    document.title = project ? `${project.title} · ${profile.name}` : `${profile.name} — Portfolio`
    if (was === route) return
    if (route.projectId) {
      window.scrollTo(0, 0)
    } else if (was.projectId && home.current && home.current.hash === route.hash) {
      window.scrollTo(0, home.current.y) // browser Back: same spot as before
    } else if (was.projectId) {
      const target = route.hash.length > 1 ? document.getElementById(route.hash.slice(1)) : null
      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    }
  }, [route])

  return (
    <div id="top">
      <Nav />
      <main>
        {route.projectId ? (
          <ProjectPage key={route.projectId} projectId={route.projectId} />
        ) : (
          <>
            <Hero />
            <ProjectGrid matchIds={projects.map((p) => p.id)} isAll accent={ACCENTS.ink} onOpen={openProject} />
            <OtherWork />
            <OffTheClock />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
