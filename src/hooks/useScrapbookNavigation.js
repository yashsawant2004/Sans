import { useCallback, useRef, useState } from 'react'

/**
 * Central page state for the scrapbook.
 * `busy` is true while a page is turning or a section holds the lock
 * (an envelope opening, a dialog on screen), and navigation is ignored.
 */
export function useScrapbookNavigation(total) {
  const [{ page, direction }, setView] = useState({ page: 0, direction: 1 })
  const [turning, setTurning] = useState(false)
  const [locked, setLocked] = useState(false)

  // Refs mirror the state so two fast clicks in one frame can't both pass.
  const pageRef = useRef(0)
  const turningRef = useRef(false)
  const lockedRef = useRef(false)

  const goTo = useCallback(
    (target) => {
      const current = pageRef.current
      if (turningRef.current || lockedRef.current) return
      if (target === current || target < 0 || target >= total) return
      pageRef.current = target
      turningRef.current = true
      setTurning(true)
      setView({ page: target, direction: target > current ? 1 : -1 })
      window.scrollTo({ top: 0, behavior: 'instant' })
    },
    [total],
  )

  const next = useCallback(() => goTo(pageRef.current + 1), [goTo])
  const previous = useCallback(() => goTo(pageRef.current - 1), [goTo])

  const finishTurn = useCallback(() => {
    turningRef.current = false
    setTurning(false)
  }, [])

  const setLock = useCallback((value) => {
    lockedRef.current = value
    setLocked(value)
  }, [])

  return {
    page,
    direction,
    total,
    busy: turning || locked,
    isFirst: page === 0,
    isLast: page === total - 1,
    goTo,
    next,
    previous,
    finishTurn,
    setLock,
  }
}
