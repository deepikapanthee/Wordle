import { GAME_STATUS } from '../constants'

/**
 * Overlay shown when the game ends. Celebrates a win or reveals the hidden
 * solution on a loss, and offers a button to start a new game.
 */
export default function GameOverModal({ gameStatus, solutionWord, onPlayAgain }) {
  if (gameStatus === GAME_STATUS.IN_PROGRESS) return null

  const won = gameStatus === GAME_STATUS.WON

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Game over">
      <div className="modal">
        <h2 className={`modal__title ${won ? 'modal__title--win' : 'modal__title--lose'}`}>
          {won ? '🎉 You Won!' : '😢 Game Over'}
        </h2>
        <p className="modal__text">
          {won ? 'Great job guessing the word.' : 'You ran out of guesses. The word was:'}
        </p>
        {!won && <div className="modal__solution">{solutionWord}</div>}
        <button type="button" className="modal__button" onClick={onPlayAgain}>
          Play Again
        </button>
      </div>
    </div>
  )
}
