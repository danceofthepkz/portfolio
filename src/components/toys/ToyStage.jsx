// Shared stage for the interactive toys. Grows vertically with its content.
// Clicks and key presses inside a toy never bubble up to the card.
const stop = (e) => e.stopPropagation()

export default function ToyStage({ children }) {
  return (
    <div
      className="relative flex min-h-60 w-full flex-col overflow-x-hidden rounded-[4px] border border-ink/20 bg-paper p-3 sm:p-4"
      onClick={stop}
      onKeyDown={stop}
      onPointerDown={stop}
    >
      {/* keeps every toy the same comfortable width, centered, in narrow and full-width cards */}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">{children}</div>
    </div>
  )
}
