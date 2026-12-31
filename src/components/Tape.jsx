/** A strip of washi tape. `kind`: stripe | dots | gingham | gold */
export default function Tape({ kind = 'stripe', className = '', rotate = 0 }) {
  return <span aria-hidden="true" className={`tape tape-${kind} ${className}`} style={{ rotate: `${rotate}deg` }} />
}
