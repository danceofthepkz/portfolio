import { footer } from '../data/details.js'

export default function Footer() {
  return (
    <footer className="border-t-[1.5px] border-ink">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5">
        <p className="font-display text-[0.95rem]">{footer.left}</p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs">
          {footer.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="underline-offset-4 decoration-[1.5px] hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
