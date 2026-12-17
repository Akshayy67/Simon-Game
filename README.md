<div align="center">

# Simon Game

**Watch the colours flash, repeat the sequence, and see how far you can get.**

The classic memory game in plain HTML, CSS and JavaScript, with no frameworks and no build step.

<br/>

[![Live demo](https://img.shields.io/badge/Live_demo-play_in_browser-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://akshayy67.github.io/Simon-Game/)
<br/>
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**[Play it here: akshayy67.github.io/Simon-Game](https://akshayy67.github.io/Simon-Game/)**

</div>

---

## What it does

- **Press Enter to start.** Each new level adds one random colour to the sequence and replays the whole sequence, one flash every 500 ms.
- **Repeat it by clicking the four pads** (red, blue, green, yellow). Clicks are ignored while the sequence is still playing.
- **Every click is checked as you go**, so the first wrong pad ends the game straight away.
- **The heading tracks your progress.** It shows the current level, then your score on game over, with a prompt to press Enter and play again.

## Built with

| Layer | Tech |
| --- | --- |
| Markup | HTML5 (`index.html`) |
| Styling | CSS with Flexbox (`style.css`) |
| Logic | Vanilla JavaScript with DOM events and timers (`app.js`) |
| Hosting | GitHub Pages |

## Run it locally

There is nothing to install and nothing to build.

```bash
git clone https://github.com/Akshayy67/Simon-Game.git
cd Simon-Game
```

Then open `index.html` in any modern browser and press **Enter**.

## How it works

- **Two arrays hold the game.** In `app.js`, `original` is the game's sequence and `selected` is what the player has clicked in the current level.
- **`levelUp()` grows the sequence.** It clears the player's input, increments the level, pushes a random colour from `["red", "green", "blue", "yellow"]` and calls `playSequence()`.
- **`playSequence()` replays it with `setInterval`.** It flashes each pad in turn by adding a `flash` class for 250 ms, and holds an `isPlaying` lock so clicks are ignored until the replay ends.
- **Each click is compared by position.** `selected[idx]` is checked against `original[idx]`. A mismatch calls `resetGame()`. A completed sequence starts the next level after 500 ms.

## Project structure

```
Simon-Game/
├── index.html   # page layout: title, status line, 2x2 grid of pads
├── style.css    # pad sizes, colours and the flash state
└── app.js       # game state, sequence playback and input checking
```
