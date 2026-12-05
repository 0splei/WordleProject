# WordleProject

A browser-based word game built with HTML, CSS, and vanilla JavaScript. Guess the five-letter word of the day in six tries.

## Run locally

Open `index.html` in your browser from the project folder. There's no build step or package installation. The game needs an internet connection to fetch the daily word and validate guesses through the Words API at `words.dev-apis.com`.

## How to play

1. Type a five-letter guess using your keyboard. Press **Backspace** to delete the last letter.
2. Press **Enter** to submit. If the API rejects the word, edit your guess and try again in the same row.
3. Use the tile colors to guide your next guess.

| Tile color | Meaning |
| --- | --- |
| Green | The letter is in the correct position. |
| Yellow | The letter is in the answer at a different position. |
| Gray | The letter is absent, or this guess uses it more times than the answer does. |

## Project files

- [index.html](index.html) defines the game board.
- [style.css](style.css) styles the tiles and animations.
- [wordle-project.js](wordle-project.js) handles keyboard input, word validation, and guess scoring.

## This is the Final Project at the "Complete Intro to Web Development, v3" Course: https://master.dev/courses/web-development-v3/