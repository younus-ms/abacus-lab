# Code guide (English) — Abacus Lab

Every part of the code: what it does, why it is written that way, and where to find it.
Order: engine, math, the abacus widget, factories, stations, build, tests.

---

## 1) Project shape

Small files that are inlined into one HTML file at build time:

```
template.html → shell (header, main, nav rail, four injection points)
styles.css    → all styling
core.js       → LAB: routing, language, index, UI helpers
math.js       → M: pure abacus arithmetic (no DOM at all)
abacus.js     → AB: bead rendering, pointer input, step coach
stations/*.js → each station calls LAB.define({...}) at load
build.mjs     → reads them all and writes dist/Abacus-Lab.html
```

`build.mjs` replaces five markers (`/*__STYLES__*/`, `/*__CORE__*/`, `/*__MATH__*/`, `/*__ABACUS__*/`,
`/*__STATIONS__*/`) with file contents. No bundler, no dependencies: `fs` and `path` only.
The split exists so each part can be read and edited alone, while the deliverable stays one
double-clickable file with no server.

---

## 2) `core.js` — the engine

### Language
```js
LAB.lang = ...            // ?lang=ar|en ← localStorage ← 'ar'
LAB.t(ar, en)             // string in the current language
LAB.pick({ar, en})        // same for a text object
LAB.num(v)                // '\u2066' + v + '\u2069'  (LTR isolation)
```
**Why `LAB.num`?** Any number inside Arabic text must keep its own order (1234, not 4321). Rather than
trusting the browser's bidi algorithm, the number is wrapped in LRI/PDI (U+2066/U+2069), which isolates
it as an LTR block inside an RTL line. CSS mirrors this with `.num{unicode-bidi:isolate;direction:ltr}`.

### Routing
`#s12` means station 12. `route()` reads the hash, finds the station in `LAB.sorted()`, and calls
`renderStation()` or `renderIndex()`. Any hash change re-runs `route()`. Before drawing anything new,
`stopAll()` runs every cleanup the previous station registered (stop animation loops, disconnect
ResizeObservers, remove listeners). Without that, old draw loops keep running in the background.

### The station shell
`renderStation(s)` builds the frame: title, subtitle, stage (`#stageHost`), "what to do", the feedback
box, the takeaway, the source line, plus the task card and controls panel (`#ctlPanel`). Then it calls
`s.mount(api)`. The API handed to a station:
```js
api.stageHost      // div to append canvases to
api.panel          // controls div
api.task(html)     // task text
api.say(kind,html) // feedback: 'ok' | 'bad' | 'hint' | ''
api.cleanup(fn)    // register teardown
api.go(n)          // navigate
```

### UI helpers
`LAB.ui.slider / segmented / toggle / button / buttons / keypad / readout / steps / table / note`.
Each returns a handle (`set`, `disable`, `value`) so a station can drive it later. `keypad` builds
1–9 + ⌫ + 0 + clear, and always renders its value `direction:ltr`.

---

## 3) `math.js` — the part that has to be exactly right

### State
`state` is an array of rods where **index 0 is the units rod** (rightmost), growing leftwards.
Each rod is `{h, e}`: active heaven beads and active earth beads.
`M.KINDS` gives `H` (heaven beads) and `E` (earth beads) per kind: soroban `1/4`, suanpan `2/5`,
Roman `1/4`, schoty `0/10`.

### The rules
- `addOnRod(kind, rod, c)` — add `c` to one rod using **rule 1 or 2 only**: if the earth beads have
  room, `+c` earth; else if a heaven bead is free, `+5` heaven and `-(5-c)` earth; and for `c` 6–9,
  `+5` heaven and `+(c-5)` earth.
- `subOnRod` — the mirror image.
- `planAdd(kind, state, r, d)` — the plan for adding digit `d` on rod `r`:
  1. rule 1 (direct) when possible;
  2. rule 2 (five friend) for `d ≤ 4`;
  3. rule 3 (ten friend): `c = 10 - d`, subtract `c` from this rod, then **add 1 to the rod on the
     left** — which may need its own rule, so the carry recurses (999 + 1 → 1000).
  Move order: subtract the complement first, then carry — the order Japanese soroban teaching uses
  (R2 in SOURCES.md).
- `planSub` — the same three rules for subtraction, with a borrow instead of a carry.
- `planNumber(kind, state, value, op)` — applies the plan digit by digit and returns the step list
  `{digit, rod, rule, moves, before, after}`; that list is what stations display and check against.

**Arithmetic test:** `test/math.test.mjs` walks every rod value 0–9 × every digit 1–9, for addition and
subtraction, on soroban and suanpan, asserting the plan exists and the resulting value is correct —
3,542 checks.

### The rest of the file
`friend5/friend10/friend9`, `sqrtPlan` (digit pairs), `cbrtPlan` (3a²d + 3ad² + d³), `toBase/fromBase`,
`roman`, `placeName`.

---

## 4) `abacus.js` — the interactive abacus

### Drawing
`layout()` computes geometry: rod width (capped at 74px so a few rods stay centred), bead height,
heaven and earth zones, beam position, and canvas size at `devicePixelRatio` (so it is not blurry on
retina screens). `draw()` paints in order: frame → beam → per rod: rod line, optional highlight,
heaven beads, earth beads.

A bead's position (`beadY`) depends on how many beads are active: active beads touch the beam, inactive
ones are pushed away by `sep`. That separation is what makes it look like a real abacus (two groups).

### Pointer input
Every bead is registered in `this.hit` with its rectangle. `pointerdown` converts the pointer to canvas
coordinates, finds the bead, and calls `click(hit)`. The click rule is the real one:
- earth bead `k` (0 = nearest the beam): if active (`k < e`) the click deactivates from `k` outwards,
  if inactive it activates up to `k`. So `e_new = k < e ? k : k + 1`.
- the heaven bead follows the same rule on `h`.

Every click emits a move `{rod, part, delta, before, value, prevValue}` — the unit the coach compares.

### The digit strip
`.ab-digits` (HTML under the canvas) shows each rod's value; its direction is `ltr` so it matches the
physical rod order (units on the right). It is refreshed in `syncDigits()` on state changes, not on
every animation frame.

### Step coach
```js
new AB.Coach({ ab, steps, onStep, onDone, onWrong, onOrder })
```
`steps` are the plan's steps, each a set of moves. The coach:
1. takes over `ab.onMove` and matches each move against the current step's remaining moves;
2. exact match consumes the move; a partial match (same direction, smaller amount) also consumes, so
   pushing beads in two clicks is accepted;
3. a move that belongs to a later step reports "that move belongs to step k";
4. anything else reports the error plus `expectedFix()` — the exact move needed, on which rod;
5. `showStep()` performs the current step automatically (the "Show me" button) with `auto:true` moves,
   which the coach ignores so they do not count as the learner's work.

---

## 5) `stations/_factories.js` — station factories

Most stations are one of four shapes, so the logic lives in factories instead of being copied:

- `F.read(o)` — abacus is set and fixed; the learner types the number on the keypad. A wrong answer
  compares digits place by place and names **the first place that differs** and the beads on it.
- `F.set(o)` — the learner sets the abacus to a target (or a sequence of targets). It verifies itself
  the moment the value matches; "Check / hint" names the differing rod and the move needed.
- `F.choose(o)` — multiple choice with an abacus on screen; each wrong option explains itself.
- `F.coach(o)` — addition/subtraction driven by a real plan from `math.js`, with the step list and coach.

---

## 6) Adding a station

```js
LAB.define(F.read({
  num: 21, cat: 'direct', kind: 'soroban', rods: 4,
  title: { ar: '…', en: '…' },
  sub:   { ar: '…', en: '…' },
  brief: { ar: '…', en: '…' },
  fact:  { ar: '…', en: '…' },
  src:   LAB.SRC.beads,
  value: function () { return LAB.rnd(1000, 9999); }
}));
```
1. Pick a free number and a category from `LAB.CATS`.
2. Write both languages (every text is a `{ar, en}` object).
3. Set the source line from `LAB.SRC` or a custom one.
4. `node build.mjs`, then open it.

---

## 7) Build and tests

```bash
node build.mjs                 # builds dist/Abacus-Lab.html and prints station count and size
node test/math.test.mjs        # pure arithmetic checks
node test/drive.mjs s1 '#s1'   # interaction test: opens Chrome, clicks real beads, prints JSON
```
`test/drive.mjs` injects a script into a copy of the built file, dispatches a real `PointerEvent` at the
bead's coordinates, and reads the result from `#fb`. So the test walks the same path a learner does:
draw → coordinates → hit test → move → check.

---

## 10. Station files and their factory (b01–b14)

The stations are not one big file: each batch lives in `stations/bNN.js`, all of them call one factory in
`stations/_factories.js`, and `build.mjs` inlines everything into `dist/Abacus-Lab.html`.

### The factory · `LAB.f(num, spec)`

| Helper | What it builds |
|--------|----------------|
| `F.read` | read the number off the abacus and type it |
| `F.set` | set a given number on the abacus |
| `F.choose` | multiple choice (`choices` in the spec) |
| `F.count` | count from one number to another by a step, accepting intermediate states |
| `F.coach` | the station lists steps, the student performs them, the coach names the wrong step |
| `F.seq` | a multi-rod step sequence (multiplication, division, roots) |
| `F.root` | square or cube root with amounts scaled to the rod they land on |
| `F.anzan` | numbers flash one after another, the student adds them mentally |
| `F.drill` | a timed 60-second drill with a score and a target |

Every station takes `src` from `LAB.SRC` (the source line shown under the station), `brief` (the ask)
and `fact` (the real rule). A new station is one object in a batch file, plus an `LAB.SRC` entry if it
needs a new reference.

### The fingers widget · `AB.Hands`

`new AB.Hands(host, { onChange })` draws two hands on a canvas: five "fingers" per hand (thumb = 5,
each other finger = 1). `value()` returns tens × 10 + units. Pointer input maps through `hitTest`.

### Mental and timed engines · `F.anzan` and `F.drill`

`F.anzan` takes `interval` (how long each number shows), `gap`, and `numbers()` returning the numbers.
`F.drill` takes `time`, `pass`, and `make()` returning `{ expr, answer }`; the score is shown against the
target and a wrong answer is counted, never punished: you move on.

### The test harness · `test/drive.mjs`

It takes the built file, injects a scenario, and opens it in headless Chrome. A scenario uses
`t.ab()` (the abacus), `t.clickBead(rod, part, k)` (a real PointerEvent click), `t.press(button text)`,
`t.typeNum(n)`, `t.fb()` (feedback text), `t.finish()`.
`node test/drive.mjs s95 '#s95'` runs one scenario and prints the result as JSON.
