<p align="center">
  <img src="https://raw.githubusercontent.com/uranest/core/main/assets/logo.png" width="110" alt="Ura">
</p>

<h1 align="center">Ura website</h1>

<p align="center">
  Official site for the <a href="https://github.com/uranest/ura">Ura</a> programming language.<br>
  Built with <a href="https://github.com/uranest/ura-js">UraJS</a>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ura-0.5.0-2F74E8" alt="ura 0.5.0">
  <img src="https://img.shields.io/badge/frontend-UraJS-555" alt="UraJS">
</p>

Pages live in `src/`. Docs, examples, and showcase programs live in `content/`.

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

## Ura

- Compiler: [uranest/ura](https://github.com/uranest/ura)
- Site: [uranest.github.io/website](https://uranest.github.io/website)
- Repos: [github.com/uranest](https://github.com/uranest)
