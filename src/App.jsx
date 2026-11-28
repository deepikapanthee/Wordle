import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import GameBoard from './components/GameBoard'
import Keyboard from './components/Keyboard'
import GameOverModal from './components/GameOverModal'
import {
  SOLUTIONS,
  MAX_ROWS,
  MAX_WORD_LENGTH,
  GAME_STATUS,
} from './constants'
import { aggregateKeyStatuses } from './utils/evaluate'

// Pick a random hidden 5-letter target word.
function pickSolution() {
  return SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)]
}

export default function App() {
  // ---- Centralized game state ----
  const [solutionWord, setSolutionWord] = useState(pickSolution)
  const [currentGuess, setCurrentGuess] = useState('')
  const [pastGuesses, setPastGuesses] = useState([])
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.IN_PROGRESS)
  const [message, setMessage] = useState('')

  // Ref used to auto-clear transient messages without re-attaching listeners.
  const messageTimer = useRef(null)

  const showMessage = useCallback((text) => {
    setMessage(text)
    if (messageTimer.current) clearTimeout(messageTimer.current)
    messageTimer.current = setTimeout(() => setMessage(''), 1500)
  }, [])

  // Clean up the pending timer on unmount (no leaked side effects).
  useEffect(() => {
    return () => {
      if (messageTimer.current) clearTimeout(messageTimer.current)
    }
  }, [])

  // Derived state: keyboard colors aggregated across all submitted guesses.
  const keyStatuses = useMemo(
    () => aggregateKeyStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord],
  )

  // ---- Input handlers ----

  const submitGuess = useCallback(() => {
    if (gameStatus !== GAME_STATUS.IN_PROGRESS) return

    if (currentGuess.length !== MAX_WORD_LENGTH) {
      showMessage('Not enough letters')
      return
    }

    const nextGuesses = [...pastGuesses, currentGuess]
    setPastGuesses(nextGuesses)
    setCurrentGuess('')

    if (currentGuess === solutionWord) {
      setGameStatus(GAME_STATUS.WON)
    } else if (nextGuesses.length >= MAX_ROWS) {
      setGameStatus(GAME_STATUS.LOST)
    }
  }, [gameStatus, currentGuess, pastGuesses, solutionWord, showMessage])

  // Single entry point shared by physical and virtual keyboards.
  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== GAME_STATUS.IN_PROGRESS) return

      if (key === 'ENTER') {
        submitGuess()
        return
      }

      if (key === 'BACKSPACE') {
        setCurrentGuess((guess) => guess.slice(0, -1))
        return
      }

      // Only A-Z, capped at 5 characters per row.
      if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((guess) =>
          guess.length < MAX_WORD_LENGTH ? guess + key : guess,
        )
      }
    },
    [gameStatus, submitGuess],
  )

  // Physical keyboard: listen for keydown events.
  useEffect(() => {
    const onKeyDown = (event) => {
      // Ignore shortcuts like Ctrl+R / Cmd+V.
      if (event.ctrlKey || event.metaKey || event.altKey) return

      if (event.key === 'Enter') {
        event.preventDefault()
        handleKey('ENTER')
      } else if (event.key === 'Backspace') {
        event.preventDefault()
        handleKey('BACKSPACE')
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase())
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleKey])

  // ---- Game lifecycle ----

  const resetGame = useCallback(() => {
    let next = pickSolution()
    // Avoid immediately repeating the same word when possible.
    while (SOLUTIONS.length > 1 && next === solutionWord) {
      next = pickSolution()
    }
    setSolutionWord(next)
    setCurrentGuess('')
    setPastGuesses([])
    setGameStatus(GAME_STATUS.IN_PROGRESS)
    setMessage('')
  }, [solutionWord])

  const isGameOver = gameStatus !== GAME_STATUS.IN_PROGRESS

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">WORDLE</h1>
        <p className="app__subtitle">Guess the 5-letter word in 6 tries</p>
      </header>

      <main className="app__main">
        <GameBoard
          solutionWord={solutionWord}
          currentGuess={currentGuess}
          pastGuesses={pastGuesses}
          gameStatus={gameStatus}
          message={message}
        />

        <div className="message" role="status" aria-live="polite">
          {message}
        </div>

        <Keyboard
          keyStatuses={keyStatuses}
          onKey={handleKey}
          disabled={isGameOver}
        />
      </main>

      <GameOverModal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        onPlayAgain={resetGame}
      />
    </div>
  )
}
