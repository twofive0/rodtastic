# Cutbank Summer

An original hot rod game set in Juniper Falls, USA, in the summer of 1968. Buy cars from the
newspaper, build and tune them, and race the locals for cash or pink slips before Labor Day.

## Play
- **Mac or Linux:** open `index.html` in any current browser. No install or build step.
- **iPhone or iPad, offline:** put this folder on any HTTPS web host, open it in Safari, then
  Share > Add to Home Screen. After the first visit it runs without a connection.
- **Mac app window:** open the hosted copy in Safari, then File > Add to Dock.

Saves stay in the browser. Menu > Move your save gives a code to carry a game to another device.

## Controls
| | Keyboard | Touch |
|---|---|---|
| Gas, brake | Up, Down (or W, S) | Pedals |
| Steer | Left, Right (or A, D) | Arrows |
| Shift up, down | Space, Q | Shift buttons |
| Pause | P | Pause |

Hold gas to rev, then shift up on green to launch. "Shift for me" is in the menu.

## Code
- `js/data.js`: engines, parts, cars, rivals and prices. Edit this to add content.
- `js/physics.js`: turns parts, wear and tune into power and grip. Rivals use the same model.
- `js/race.js`: the race. `js/art.js`: all artwork. `js/audio.js`: all sound. `js/ui.js`: town, garage, saves.
- `node test/run.js` checks content and quarter-mile times. `test/browser.js` and `test/balance.js` need Playwright.
- `sw.js` caches the game for offline play. Change `V` in it when you change files.
