import { useRef } from 'react'

// The live simulation figure from the thesis article (public/mouse/), in its compact card layout.
export default function MouseSimToy() {
  const observer = useRef(null)
  function onLoad(e) {
    // Same-origin page: keep the frame as tall as its content at every width.
    const frame = e.currentTarget
    const doc = frame.contentDocument
    if (!doc) return
    const fit = () => {
      frame.style.height = `${doc.body.scrollHeight}px`
    }
    observer.current?.disconnect()
    observer.current = new ResizeObserver(fit)
    observer.current.observe(doc.body)
    fit()
  }
  return (
    <iframe
      src={`${import.meta.env.BASE_URL}mouse/index.html?card=1`}
      title="Interactive simulation: four-parameter choice-history RL model with a 3D mouse"
      loading="lazy"
      onLoad={onLoad}
      style={{ height: 620 }}
      className="block w-full border-[1.5px] border-ink bg-white"
    />
  )
}
