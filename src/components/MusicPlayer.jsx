import { Music, Pause, VolumeX } from 'lucide-react'
import { music } from '../data/messages.js'

const COPY = {
  off: { label: 'Play background music', text: 'Music', Icon: Music },
  on: { label: 'Pause background music', text: 'Music on', Icon: Pause },
  missing: { label: 'Music is not available. Try again', text: 'No music', Icon: VolumeX },
}

/** Floating toggle: sits in the nav bar's left gap on phones, top right on larger screens. */
export default function MusicPlayer({ audioRef, status, onToggle, alone }) {
  const { label, text, Icon } = COPY[status]
  return (
    <>
      <audio ref={audioRef} src={music.src} loop preload="none" />
      <button
        type="button"
        aria-label={label}
        onClick={onToggle}
        className={`fixed z-[60] flex size-12 flex-col items-center justify-center rounded-[5px_8px_4px_9px] border border-muted text-rose-deep transition-colors hover:bg-blush sm:top-3 sm:right-3 sm:bottom-auto sm:left-auto sm:h-10 sm:w-auto sm:flex-row sm:gap-2 sm:px-3 ${
          status === 'on' ? 'bg-blush' : 'bg-paper'
        } bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-2 ${alone ? 'sm:shadow-md' : ''}`}
      >
        <Icon aria-hidden="true" className="size-4" />
        <span className="text-[0.625rem] leading-tight font-bold whitespace-nowrap sm:text-sm">{text}</span>
      </button>
    </>
  )
}
