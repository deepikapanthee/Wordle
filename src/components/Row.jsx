import Tile from './Tile'

/**
 * One row of 5 tiles. Renders a submitted guess (with evaluated statuses),
 * the currently typing guess, or an empty row.
 */
export default function Row({ guess, evaluation, isCurrent, shake }) {
  const tiles = Array.from({ length: 5 }, (_, i) => ({
    letter: guess[i] || '',
    status: evaluation ? evaluation[i] : null,
  }))

  const classes = ['row']
  if (isCurrent) classes.push('row--current')
  if (shake) classes.push('row--shake')

  return (
    <div className={classes.join(' ')} role="group" aria-label={`Guess row: ${guess || 'empty'}`}>
      {tiles.map((tile, i) => (
        <Tile
          key={i}
          index={i}
          letter={tile.letter}
          status={tile.status}
          isCurrent={isCurrent}
        />
      ))}
    </div>
  )
}
