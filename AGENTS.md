# Repository Guidelines

## Project Structure

- `index.html` is the main menu, `login.html` collects the player name, and `game.html` loads `game.js` for movement, map transitions, dialogue, quests, and saves.
- `css/index.css` styles the menu and login pages. `css/style.css` styles the game. The Legends screen loads shared CSS and JavaScript from its HTML entry point under `legends/`. Check the page's actual includes before editing similarly named root files.
- `data/` contains map-specific NPC and dialogue JSON. Map artwork lives in `map1/`, with masks in `map1/mask/`. Use `pers/` for character art, `img/` for general imagery, and `mini-games/italmas/` for quest assets.

## Local Development

- Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000/`. Serve the pages over HTTP so the game's `fetch()` calls can load dialogue JSON.
- Run `node --check game.js` or `node --check js/platform.js` to check JavaScript syntax after edits. The project uses plain HTML, CSS, and JavaScript and has no configured build, lint, or formatting command.

## Style and Naming

Use two-space indentation in `game.js` and dialogue JSON, and match the surrounding style in other files. Follow the existing JavaScript conventions for single-quoted strings, camelCase names, and uppercase configuration constants such as `MAPS`. Use lowercase map IDs such as `udmurt_house` and preserve exact asset filename casing. Keep Russian player-facing text consistent with nearby copy.

## Testing

There is no configured automated test suite or coverage target. Smoke-test changes in a browser by starting a game from the menu and exercising the affected flow. For map changes, check movement, transitions, and NPC dialogue. For progression changes, reload to verify saves and check the Legends screen. Inspect the browser console and Network panel for script errors, missing assets, or failed JSON requests.

## Commits and Pull Requests

Use a short, imperative commit summary that names the affected feature. In pull requests, describe the player-facing change, list the flows you verified, link related issues when available, and include screenshots for visible changes.
