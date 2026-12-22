# Ink & Indent — Ura website design

## Direction

Editorial craft surface. Night-first ink, day paper. One accent: logo blue `#2F74E8`, used solid and rarely.

The site is a bench with code on it. Spacing is generous. Color and motion stay quiet and specific to Ura. The page speaks like a craftsperson: short English sentences, no hype, no fandom, no slogan.

Implementation: Tailwind utilities for layout and chrome, `tokens.css` for the palette, `site.css` for code panes and other compiler-specific surfaces. Preflight stays off so CodeMirror and the existing panes keep their metrics.

Inspired by careful layout craft (air, hairline rules, one product pane). Not a SaaS landing page. Not a gradient-hero template.

## Voice

- English on the chrome, headings, ledes, docs, and 404.
- Hero samples print the English form of the literary lines.
- French literary lines appear only as printed strings in two or three docs samples.
- Those French lines stay off the hero, nav, footer, and section copy.
- Code samples teach a language or library fact. They do not carry character names from books, comics, or film.

## Tokens

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F6F1E8` | `#0E1116` |
| `--ink` | `#1A1A1A` | `#E8E6E1` |
| `--muted` | `#5C564C` | `#A8A39A` |
| `--line` | `#D9D0C3` | `#2A3038` |
| `--raised` | `#FFFBF4` | `#171B22` |
| `--accent` | `#2F74E8` | `#2F74E8` |
| `--accent-hi` | `#245DBE` | `#6AA2F0` |

Type: IBM Plex Sans (UI), IBM Plex Mono (code).

Surfaces: page, raised pane, code. Three layers only.

Measure: home, docs, packages, and the other pages share the `1320px` wrap so they stay aligned.

## Motifs

- Indentation as geometry: a short left mark draws when a home section enters.
- Pipeline: a compile dot walks `ura install → lexer → tree → normalize → ucg → LLVM → machine code`.
- Code is a first-class surface. One Light / One Dark Pro live only inside code panes.

## Home order

Hero, libraries, benchmark, projects, install. Intent first, then the catalog, then the measured result, then the command.

## Anti-patterns

No gradient headlines, purple washes, glass stacks, glow buttons, shimmer, typewriter slogans, aurora, meteors, tilt cards, marquees, stock photos, three-column feature spam, Inter/Roboto/Geist.

No anime, movie, or comic quotes on the page. No meme-y references.

## Components

| Piece | Rule |
|---|---|
| Radius | `10px` cards, panes, and buttons. Chips may stay compact |
| Primary button | one filled accent action per view |
| Adjacent buttons | same height and same width |
| Pager | quiet text links, same weight both sides |
| Code / output | same pane family; output is not a second color slab |
| Scrollbars | thin, muted, no native gutter chrome |
| Footer | Home, Docs, GitHub, install, then the quiet copyright line |

## Motion

Authored, few, about the language:

- Hero tab pill slides; code crossfades; the result settles after the code
- Section indent mark draws, then the heading
- Library map: packages ride three circular orbits; hover pauses the orbits and draws that package’s links
- A library click opens the drawer, with needs and used-by chips on one hairline row
- Project cards settle in a short stagger; a scan line reads each code shot once
- Compile chips on the Ura card step while that gallery is on screen
- Compile dot walks the pipeline; pause when off-screen
- Cards lift 2px on hover
- Copy / Run press in 120ms
- Docs TOC mark slides to the current heading
- Day/night surfaces crossfade in 200ms

No looping decoration in the hero. Title stays still on first paint. The library map may keep moving while it is on screen. Honor `prefers-reduced-motion`.

## Research notes

- Velora: token discipline, hairline borders, hero + product pane, quiet header. Do not copy its palette or effect catalog.
- Bun: install first, docs integrated with landing, command presentation.
- Gleam: friendly without being childish; calm density.
- Ura truth: README programs, `ura init/install/run`, LLVM 12, version 0.0.1.
