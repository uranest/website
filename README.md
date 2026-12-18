# Ura website

Official site for the [Ura](https://github.com/uranest/ura) programming language.

**Stack:** one HTML page, CSS, and vanilla JS. A small Node script generates that page from fixtures.

```
npm run build
npm run dev
```

Open `http://localhost:4321/`.

## Scripts

| Command | What |
|---|---|
| `npm run build` | Generate the single page + `js/examples-data.js` |
| `npm run dev` | Build, then serve on port 4321 with local `ura` run API |
| `npm run check:examples` | Run fixtures with `bin/ura` |

```
URA=/path/to/ura npm run check:examples
```

Default looks for `../ura-lang/bin/ura`.

## Design

See [DESIGN.md](./DESIGN.md) — Ink & Indent.

Night-first ink, day paper, accent `#2F74E8`. No framework runtime.
