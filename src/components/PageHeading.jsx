import { Underline } from './Doodles.jsx'

/** Editorial page title. Receives focus after each page turn. */
export default function PageHeading({ id, children, className = '', underline = true }) {
  return (
    <div className={`relative ${className}`}>
      <h1
        id={id}
        tabIndex={-1}
        data-page-heading
        className="font-display text-[clamp(1.9rem,1.2rem+2.9vw,3.3rem)] leading-[1.12] font-medium text-balance"
      >
        {children}
      </h1>
      {underline && <Underline className="mt-2 h-3 w-40 text-rose sm:w-56" />}
    </div>
  )
}
