import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import FloatingDecorations from './components/FloatingDecorations.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import Navigation from './components/Navigation.jsx'
import ScrapbookPage from './components/ScrapbookPage.jsx'
import SecretNote from './components/SecretNote.jsx'
import { chapters } from './data/messages.js'
import { useMusic } from './hooks/useMusic.js'
import { useScrapbookNavigation } from './hooks/useScrapbookNavigation.js'
import Appreciation from './sections/Appreciation.jsx'
import FunnyCorner from './sections/FunnyCorner.jsx'
import NewYearFinale from './sections/NewYearFinale.jsx'
import PersonalLetter from './sections/PersonalLetter.jsx'
import Welcome from './sections/Welcome.jsx'

const PAPERS = ['', 'grid-paper', 'dotted-paper', '', '']

/** Toggle-able set of keys, stored as an object: { personality: true } */
function useToggles() {
  const [state, setState] = useState({})
  const toggle = useCallback((key) => setState((s) => ({ ...s, [key]: !s[key] })), [])
  return [state, toggle]
}

export default function App() {
  const nav = useScrapbookNavigation(chapters.length)
  const music = useMusic()
  const { page, goTo, next, setLock } = nav

  // Everything the reader has opened lives here so it survives page turns.
  const [cover, setCover] = useState('closed')
  const [notes, toggleNote] = useToggles()
  const [jokes, toggleJoke] = useToggles()
  const [letterStatus, setLetterStatus] = useState('sealed')
  const [bookClosed, setBookClosed] = useState(false)

  const playMusic = music.play
  const openCover = useCallback(() => {
    setCover('opening')
    setLock(true)
    playMusic()
  }, [playMusic, setLock])
  const coverOpened = useCallback(() => {
    setCover('open')
    setLock(false)
  }, [setLock])
  const openLetter = useCallback(() => setLetterStatus('open'), [])
  const letterRead = useCallback(() => setLetterStatus('read'), [])

  // Leaving a sealed cover always plays the envelope first.
  const guard = (move) => (target) => (cover === 'closed' ? target !== 0 && openCover() : move(target))
  const handleNext = useCallback(() => (cover === 'closed' ? openCover() : next()), [cover, openCover, next])

  const finishTurn = () => {
    nav.finishTurn()
    document.querySelector('[data-page-heading]')?.focus({ preventScroll: true })
  }

  const sections = [
    <Welcome cover={cover} onOpen={openCover} onOpened={coverOpened} onNext={next} />,
    <Appreciation openNotes={notes} onToggle={toggleNote} />,
    <FunnyCorner done={jokes} onRun={toggleJoke} setLock={setLock} />,
    <PersonalLetter status={letterStatus} onOpen={openLetter} onRead={letterRead} setLock={setLock} />,
    <NewYearFinale onClose={() => setBookClosed(true)} />,
  ]

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip">
        <FloatingDecorations />
        {bookClosed ? (
          <SecretNote onReopen={() => setBookClosed(false)} />
        ) : (
          <>
            <main
              className="relative mx-auto grid max-w-[74rem] grid-cols-1 px-2 pt-2.5 pb-[calc(var(--nav-h)+0.625rem)] sm:px-5 md:pt-6 md:pb-[calc(var(--nav-h)+1.5rem)] xl:px-10"
              style={{ perspective: 2400, perspectiveOrigin: '50% 45vh' }}
            >
              {/* the rest of the book, peeking out under the current page */}
              <span aria-hidden="true" className="sheet col-start-1 row-start-1 translate-x-1 translate-y-1 rotate-[0.35deg] rounded-r-lg" />
              <AnimatePresence initial={false} custom={nav.direction} onExitComplete={finishTurn}>
                <ScrapbookPage key={page} direction={nav.direction} labelledBy={`${chapters[page].id}-title`} paper={PAPERS[page]}>
                  {sections[page]}
                </ScrapbookPage>
              </AnimatePresence>
            </main>
            <Navigation
              page={page}
              busy={nav.busy}
              isFirst={nav.isFirst}
              isLast={nav.isLast}
              onNext={handleNext}
              onPrevious={nav.previous}
              onSelect={guard(goTo)}
            />
          </>
        )}
        <MusicPlayer audioRef={music.audioRef} status={music.status} onToggle={music.toggle} alone={bookClosed} />
      </div>
    </MotionConfig>
  )
}
