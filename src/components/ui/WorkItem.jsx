export const FOCUS_RING = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent)]'

const OutIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[0.95em] w-[0.95em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 14 21 3M15 3h6v6M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
  </svg>
)

/* A link out to a demo, a design file or a store. `about` names the project for screen readers. */
export function OutLink({ href, about, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded font-bold text-accent decoration-2 underline-offset-[6px] hover:underline ${FOCUS_RING} ${className}`}
    >
      {children}
      <span className="sr-only">{about}</span>
      <OutIcon />
    </a>
  )
}

/* The frame every picture of the work sits in, so the sections read as one system */
export function Picture({ src, ratio = 'aspect-[8/5]', className = '', children }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-bg-soft ring-1 ring-[color:var(--border-strong)] ${ratio} ${className}`}>
      {children || <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />}
    </div>
  )
}
