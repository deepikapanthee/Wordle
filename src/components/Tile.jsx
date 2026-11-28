/**
 * A single letter tile on the board.
 * Handles empty, filled (typing), and evaluated (green/yellow/gray) states.
 */
export default function Tile({ letter, status, index, isCurrent }) {
  const classes = ['tile']

  if (status) {
    // Submitted tile: reveal color with a staggered flip animation.
    classes.push(`tile--${status}`)
  } else if (letter) {
    // Live typing state.
    classes.push('tile--filled')
  } else if (isCurrent) {
    // Empty slot on the active row gets a pulsing outline.
    classes.push('tile--empty')
  }

  return (
    <div
      className={classes.join(' ')}
      style={{ '--delay': `${index * 0.3}s` }}
      data-letter={letter || undefined}
      aria-label={letter ? `Letter ${letter}` : 'Empty tile'}
    >
      {letter}
    </div>
  )
}
