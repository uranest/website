# Ura website

Official site for the [Ura](https://github.com/uranest/ura) programming language.

Built with UraJS. Pages live in `src/`. Docs, examples, and showcase programs live in `content/`.

```
npm run dev
npm run build
```

Open `http://localhost:4321/`.

## Layout

```
content/     docs samples, examples, showcase programs
scripts/     UraJS CLI and site scripts
src/         pages, components, styles, runtime
.ura/        UraJS config
out/         build output
```

## Scripts

| Command | What |
|---|---|
| `npm run dev` | Vendor CodeMirror, generate site data, serve on port 4321 |
| `npm run build` | Static site in `out/` |
| `npm run check:examples` | Compile and run `content/examples` with `ura` |

```
URA=/path/to/ura npm run check:examples
```

## Design

See [DESIGN.md](./DESIGN.md).
