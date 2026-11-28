// Pure game-logic helpers: guess evaluation and keyboard status aggregation.

// Tile statuses produced by evaluation.
export const TILE_STATUS = {
  CORRECT: 'correct', // green  - letter in word, correct slot
  PRESENT: 'present', // yellow - letter in word, different slot
  ABSENT: 'absent',   // gray   - letter not in word
}

// Priority used when merging statuses for the on-screen keyboard.
const STATUS_RANK = {
  [TILE_STATUS.ABSENT]: 1,
  [TILE_STATUS.PRESENT]: 2,
  [TILE_STATUS.CORRECT]: 3,
}

/**
 * Evaluate a 5-letter guess against the solution using classic Wordle rules:
 *  - green : letter matches the solution in the same slot
 *  - yellow: letter exists in the solution but in another slot (duplicate-aware)
 *  - gray  : letter does not exist in the solution
 *
 * Returns an array of statuses, one per letter of the guess.
 */
export function evaluateGuess(guess, solution) {
  const result = Array(guess.length).fill(TILE_STATUS.ABSENT)
  const remaining = {}

  // First pass: lock in exact matches and count the remaining solution letters.
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === solution[i]) {
      result[i] = TILE_STATUS.CORRECT
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1
    }
  }

  // Second pass: mark yellows only while unconsumed solution letters remain.
  for (let i = 0; i < guess.length; i++) {
    if (result[i] === TILE_STATUS.CORRECT) continue
    const letter = guess[i]
    if (remaining[letter] > 0) {
      result[i] = TILE_STATUS.PRESENT
      remaining[letter] -= 1
    }
  }

  return result
}

/**
 * Build a map of letter -> best status across all submitted guesses so the
 * virtual keyboard can mirror the grid colors (green > yellow > gray).
 */
export function aggregateKeyStatuses(pastGuesses, solution) {
  const statuses = {}

  for (const guess of pastGuesses) {
    const evaluation = evaluateGuess(guess, solution)
    for (let i = 0; i < guess.length; i++) {
      const letter = guess[i]
      const status = evaluation[i]
      if (!statuses[letter] || STATUS_RANK[status] > STATUS_RANK[statuses[letter]]) {
        statuses[letter] = status
      }
    }
  }

  return statuses
}
