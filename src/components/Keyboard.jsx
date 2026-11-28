import Key from './Key'
import { KEYBOARD_ROWS } from '../constants'

/**
 * Interactive on-screen keyboard. Sends key presses up through onKey and
 * mirrors the tile status colors for letters already used in guesses.
 */
export default function Keyboard({ keyStatuses, onKey, disabled }) {
  return (
    <div className={`keyboard${disabled ? ' keyboard--disabled' : ''}`} role="group" aria-label="Virtual keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div className="keyboard__row" key={rowIndex}>
          {row.map((k) => (
            <Key
              key={k}
              k={k}
              status={keyStatuses[k] || null}
              onKey={disabled ? () => {} : onKey}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
