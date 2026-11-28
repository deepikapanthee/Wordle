/**
 * A single key on the virtual keyboard. Reflects the same green/yellow/gray
 * status codes as the grid so the player can track dead or available letters.
 */
export default function Key({ k, status, onKey }) {
  const classes = ['key']
  if (k === 'ENTER' || k === 'BACKSPACE') classes.push('key--wide')
  if (status) classes.push(`key--${status}`)

  const label = k === 'BACKSPACE' ? '⌫' : k

  return (
    <button
      type="button"
      className={classes.join(' ')}
      onClick={() => onKey(k)}
      aria-label={k === 'BACKSPACE' ? 'Backspace' : k}
    >
      {label}
    </button>
  )
}
