---
node-line: 24
releases: 23.x, 24.x
full-support-from: 24.12.0
---

# Node.js 24

Releases 23.x and 24.x. Every replacement below works from Node 24.12.0 on. With a lower 24.x minimum, skip the rows above it.

## Became stable on this line

| Since | Builtin | Replaces |
|---|---|---|
| 24.8.0 | [`path.matchesGlob()`](https://nodejs.org/api/path.html#pathmatchesglobpath-pattern) (22.x: 22.20.0) | [minimatch](../references/minimatch.md) |
| 24.10.0 | [`--env-file`](https://nodejs.org/api/cli.html#--env-filefile), [`process.loadEnvFile()`](https://nodejs.org/api/process.html#processloadenvfilepath) (22.x: 22.21.0) | [dotenv](../references/dotenv.md) |
| 24.12.0 | [TypeScript type stripping](https://nodejs.org/api/typescript.html#type-stripping) | [ts-node](../references/ts-node.md), [tsx](../references/tsx.md) |

## Stable since earlier lines

Replaceable on every 24.x release. Details are in each `../references/<package>.md`, the exact versions in [node-22.md](node-22.md), [node-20.md](node-20.md), [node-18.md](node-18.md) and [node-16.md](node-16.md):

abort-controller, axios, chai, chalk, commander, cross-fetch, debug, deep-equal, del, delay, fast-glob, form-data, fs-extra, get-stream, glob, got, jest, lodash.clonedeep, lodash.isequal, make-dir, md5, minimist, mkdirp, mocha, ncp, node-fetch, nodemon, pify, pump, qs, query-string, recursive-readdir, request, rimraf, sinon, source-map-support, strip-ansi, tmp, uuid, ws, yargs

## Available but not stable

| Builtin | State on 24.x | Stable since | Affects |
|---|---|---|---|
| [`node:sqlite`](https://nodejs.org/api/sqlite.html) | release candidate since 24.15.0, experimental before | not yet | [better-sqlite3](../references/better-sqlite3.md), [sqlite3](../references/sqlite3.md) |
| `node --test --watch` | experimental | 26.14.0 | jest, mocha |
| `--experimental-test-coverage`, `mock.module()` | experimental | not yet | jest |
| `--use-env-proxy` | 24.5.0, experimental | not yet | axios |

## Smaller changes

- 23.0.0: global `crypto` is stable
- 23.1.0: `mock.timers` is stable
- 24.4.0: `mkdtempDisposable()` in `node:fs/promises`
- 24.13.1: `crypto.hash()` is stable
- 24.16.0: `crypto.randomUUIDv7()`, hex colors in `util.styleText()`, `followSymlinks` option of `fs.glob()`
