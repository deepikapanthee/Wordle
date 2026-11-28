# Wordle Clone (React)

A functional clone of the popular online word game **Wordle**, built with React + Vite.

## Features

- **6x5 game matrix** — 6 guess rows with 5 letter tiles each
- **Component architecture** — `<GameBoard>`, `<Row>`, `<Tile>`, `<Keyboard>`, `<Key>`, `<GameOverModal>`
- **Centralized state** — `solutionWord`, `currentGuess`, `pastGuesses`, `gameStatus` (`IN_PROGRESS` / `WON` / `LOST`)
- **Physical + virtual input** — `keydown` listener plus a clickable on-screen keyboard
- **Input rules** — A–Z only, max 5 letters per row, functional Backspace and Enter
- **Tile evaluation** — classic green (correct) / yellow (present) / gray (absent) rules with duplicate-letter handling
- **Keyboard syncing** — virtual keys mirror the grid color codes
- **Win/loss conditions** — input halts on a win; a game-over modal reveals the solution after 6 failed guesses
- **CSS state management** — conditional class layouts drive all dynamic tile/key colors and animations

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview production build
```

## Project structure

```
src/
├── App.jsx                     # Centralized state + keyboard event architecture
├── constants.js                # Solution words, keyboard layout, game constants
├── index.css                   # Global styles + conditional state classes
├── utils/
│   └── evaluate.js             # Guess evaluation & keyboard status aggregation
└── components/
    ├── GameBoard.jsx           # 6x5 matrix renderer
    ├── Row.jsx                 # Single guess row
    ├── Tile.jsx                # Single letter tile
    ├── Keyboard.jsx            # On-screen virtual keyboard
    ├── Key.jsx                 # Individual keyboard key
    └── GameOverModal.jsx       # Win/loss overlay revealing the solution
```

## How to play

Type a 5-letter word using your physical keyboard or the on-screen keys, then press **Enter** to submit. Green means the letter is correct, yellow means it exists elsewhere, gray means it is not in the word. You have 6 attempts.
