# Ink & Indent — Ura website design

## Direction

Handcrafted workshop feel. Night-first ink, day paper. One accent: logo blue `#2F74E8`.

Not a SaaS landing page. Not a personal portfolio. Not Gleam pastel clone. Not Abid space chrome.

## Tokens

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F6F1E8` | `#0E1116` |
| `--ink` | `#1A1A1A` | `#E8E6E1` |
| `--muted` | `#5C564C` | `#9A958C` |
| `--line` | `#D9D0C3` | `#2A3038` |
| `--raised` | `#FFFBF4` | `#171B22` |
| `--accent` | `#2F74E8` | `#2F74E8` |
| `--accent-hi` | `#245DBE` | `#6AA2F0` |
| `--code-bg` | `#FAFAFA` | `#282C34` |

Type: IBM Plex Sans (UI), IBM Plex Mono (code).

## Motifs

- Indentation as geometry (idea rail of page sections).
- Pipeline strip: `source → tokens → ast → ucg → machine code`.
- Code is a first-class surface; One Light / One Dark Pro only inside code panes.

## Anti-patterns

No purple gradients, glassmorphism stacks, card-in-card, glow buttons, stock photos, three-column feature spam, decorative floaters, Inter/Roboto.

## Components

| Piece | Rule |
|---|---|
| Radius | `10px` cards and panes, pill only for buttons and chips |
| Primary button | one filled accent action per view |
| Pager | quiet text links, same weight both sides |
| Code / output | same pane family; output is not a second color slab |
| Scrollbars | thin, muted, no native gutter chrome |

## Motion

Scroll reveal for pipeline and section continuity. Microinteractions on copy. Honor `prefers-reduced-motion`.

## Research notes

- Bun: install first, docs integrated with landing, command presentation.
- Gleam: friendly without being childish; calm density.
- Abid: depth and scroll storytelling — translate to compiler pipeline, not personal layers.
- Ura truth: README 20 programs, `ura init/install/run`, LLVM 12, version 0.0.1.
