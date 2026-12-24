# Indent — Ura website design

## Direction

The site is a workshop. Night-first ink, day paper. One accent: logo blue `#2F74E8`.

Ura’s shape is the indent. A colon opens a block. The body steps in. The site uses that geometry: a body steps in, a live program sits on the bench.

Home, docs, libraries, and install share one motion language. Docs are not a manual of stacked cards. A chapter is a live bench with tabs. A fact page is one idea and the program that proves it.

## Voice

- English on the chrome, headings, and 404.
- Docs talk as little as they can. The board shows the fact. The program proves it.
- Comments appear inside samples. They do not get their own lesson.

## Samples

- People names such as `ada` and `grace` are fine.
- Book titles from this list may appear as catalog data: Dune, Neuromancer, The Left Hand of Darkness, Snow Crash, Hyperion, Foundation, Kindred, Blindsight, Ancillary Justice, The Dispossessed.
- Samples do not carry character names from books, comics, or film.
- Samples do not carry anime, movie, or comic quotes.
- The program proves the fact. Motto lines are not stdout.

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

Type: IBM Plex Sans, IBM Plex Mono.

## Home order

Language, libraries, tools, benchmark, projects, install. Each home section is one viewport. Scroll between those pages is animated. Reduced motion stays instant.

The hero is the kicker Language, the title Ura, Install / Introduction, then a full-width live program. One column. Display size `clamp(2.4rem, 6vw, 4.4rem)`. No identity lede. No indent marks. The live pane grows into leftover viewport. The sample is short enough to read in full.

## Docs

A chapter hub is a tabbed bench. Pick Types, Bits, or Format and the stage and the program change together.

A fact page is the title, the board, then the program and stdout. Notes stay off the page.

`/docs/language/comments` opens Indent. `//` and `/* */` show up in the samples.

Old `/docs/language/values#bits` hashes open `/docs/language/bits`.

## Motion

Every motion shows a language fact or a place in the walk:

- Hero and chapter tab pills slide
- Bit cells settle when the operator changes
- Library packages orbit; hover draws that package’s links
- Home pages snap and enter as a walk
- Copy / Run press in 120ms

Honor `prefers-reduced-motion`.

## Anti-patterns

No gradient headlines, purple washes, glass stacks, glow buttons, card grids of catalog blurbs, three-column feature spam, Inter/Roboto/Geist.
No comments tutorial page.
