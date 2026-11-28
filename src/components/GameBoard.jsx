import { useMemo } from 'react'
import Row from './Row'
import { MAX_ROWS, MAX_WORD_LENGTH, GAME_STATUS } from '../constants'
import { evaluateGuess } from '../utils/evaluate'

/**
 * The 6x5 game matrix. Renders submitted rows with their evaluated colors,
 * the active typing row, and the remaining empty rows.
 */
export default function GameBoard({ solutionWord, currentGuess, pastGuesses, gameStatus, message }) {
  // Memoize evaluations so submitted rows are not re-evaluated on every render.
  const evaluations = useMemo(
    () => pastGuesses.map((guess) => evaluateGuess(guess, solutionWord)),
    [pastGuesses, solutionWord],
  )

  const activeRowIndex = pastGuesses.length
  const isShaking =
    gameStatus === GAME_STATUS.IN_PROGRESS && message === 'Not enough letters'

  const rows = Array.from({ length: MAX_ROWS }, (_, i) => {
    const isSubmitted = i < pastGuesses.length
    const isActive = i === activeRowIndex && gameStatus === GAME_STATUS.IN_PROGRESS

    return (
      <Row
        key={i}
        guess={isSubmitted ? pastGuesses[i] : isActive ? currentGuess : ''}
        evaluation={isSubmitted ? evaluations[i] : null}
        isCurrent={isActive}
        shake={isActive && isShaking}
      />
    )
  })

  return (
    <div className="game-board" role="grid" aria-label="Wordle game board">
      {rows}
    </div>
  )
}
