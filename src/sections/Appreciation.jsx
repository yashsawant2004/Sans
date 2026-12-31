import { Arrow, PressedFlowers } from '../components/Doodles.jsx'
import PageHeading from '../components/PageHeading.jsx'
import StickyNote from '../components/StickyNote.jsx'
import { appreciation } from '../data/messages.js'

const LOOKS = [
  { tilt: -3, color: 'bg-blush', fastener: 'tape', place: '' },
  { tilt: 2, color: 'bg-butter', fastener: 'pin', place: 'mt-5' },
  { tilt: -1.5, color: 'bg-[#f3dcc8]', fastener: 'clip', place: 'lg:-mt-2' },
  { tilt: 2.5, color: 'bg-butter', fastener: 'gingham', place: 'max-lg:mt-4' },
  { tilt: -2, color: 'bg-[#f3dcc8]', fastener: 'tape', place: 'lg:mt-7' },
  { tilt: 1.5, color: 'bg-blush', fastener: 'pin', place: 'mt-4 lg:mt-2' },
]

export default function Appreciation({ openNotes, onToggle }) {
  return (
    <div className="grid flex-1 gap-8 lg:grid-cols-[18.5rem_1fr] lg:gap-12">
      <div className="relative lg:pt-6">
        <PageHeading id="appreciation-title">{appreciation.title}</PageHeading>
        <div className="mt-4 flex items-end gap-2 lg:mt-10">
          <p className="max-w-56 -rotate-3 font-hand text-[1.7rem] leading-none font-bold text-rose-deep">{appreciation.annotation}</p>
          <Arrow className="w-14 rotate-[35deg] text-muted lg:rotate-0" />
        </div>
        <PressedFlowers className="mt-10 ml-6 hidden w-32 rotate-6 lg:block" />
      </div>

      <ul className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-x-4 gap-y-7 self-center sm:grid-cols-3 sm:gap-x-6 lg:gap-x-8">
        {appreciation.notes.map((note, i) => (
          <StickyNote key={note.id} note={note} look={LOOKS[i % LOOKS.length]} open={!!openNotes[note.id]} onToggle={onToggle} hint={appreciation.hint} />
        ))}
      </ul>
    </div>
  )
}
