---
node-line: 20
releases: 19.x, 20.x
full-support-from: 20.13.0
---

# Node.js 20

End-of-life line. Releases 19.x and 20.x. Every replacement below works from Node 20.13.0 on. With a lower 20.x minimum, skip the rows above it.

## Became stable on this line

| Since | Builtin | Replaces |
|---|---|---|
| 20.0.0 | [`node:test`](https://nodejs.org/api/test.html) | [jest](../references/jest.md), [mocha](../references/mocha.md), [sinon](../references/sinon.md) |
| 20.0.0 | [`util.parseArgs()`](https://nodejs.org/api/util.html#utilparseargsconfig) | [commander](../references/commander.md), [minimist](../references/minimist.md), [yargs](../references/yargs.md) |
| 20.1.0 | [`fs.readdir()`](https://nodejs.org/api/fs.html#fspromisesreaddirpath-options) with `recursive` (18.x: 18.17.0) | [recursive-readdir](../references/recursive-readdir.md) |
| 20.13.0 | [`node --watch`](https://nodejs.org/api/cli.html#--watch) | [nodemon](../references/nodemon.md) |

## Stable since earlier lines

Replaceable on every 20.x release. Details are in each `../references/<package>.md`, the exact versions in [node-18.md](node-18.md) and [node-16.md](node-16.md):

abort-controller, chai, debug, deep-equal, delay, get-stream, lodash.clonedeep, lodash.isequal, make-dir, md5, mkdirp, pify, pump, qs, query-string, rimraf, source-map-support, strip-ansi, tmp, uuid

## Available but not stable

| Builtin | State on 20.x | Stable since | Affects |
|---|---|---|---|
| `fetch()`, `FormData` | experimental | 21.0.0 | axios, cross-fetch, form-data, got, node-fetch, request |
| `fs.cp()` | experimental | 22.3.0 | fs-extra, ncp |
| `WebSocket` | 20.10.0, behind `--experimental-websocket` | 22.4.0 | ws |
| `util.styleText()` | 20.12.0, experimental | 22.13.0 | chalk |
| `path.matchesGlob()` | 20.17.0, experimental | 22.20.0 | minimatch |
| `--env-file`, `process.loadEnvFile()` | 20.6.0 and 20.12.0, experimental | 22.21.0 | dotenv |
| `mock.timers` | 20.4.0, experimental | 23.1.0 | jest, sinon |

## Smaller changes

- 20.16.0: `allowNegative` option of `util.parseArgs()`
