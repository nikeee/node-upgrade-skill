---
node-line: 18
releases: 17.x, 18.x
full-support-from: 18.17.0
---

# Node.js 18

End-of-life line. Releases 17.x and 18.x. Every replacement below works from Node 18.17.0 on. With a lower 18.x minimum, skip the rows above it.

## Became stable on this line

| Since | Builtin | Replaces |
|---|---|---|
| 17.0.0 | [`structuredClone()`](https://nodejs.org/api/globals.html#structuredclonevalue-options) | [lodash.clonedeep](../references/lodash.clonedeep.md) |
| 18.17.0 | [`fs.readdir()`](https://nodejs.org/api/fs.html#fspromisesreaddirpath-options) with `recursive` | [recursive-readdir](../references/recursive-readdir.md) |

## Stable since earlier lines

Replaceable on every 18.x release. Details are in each `../references/<package>.md`, the exact versions in [node-16.md](node-16.md):

abort-controller, chai, debug, deep-equal, delay, get-stream, lodash.isequal, make-dir, md5, mkdirp, pify, pump, qs, query-string, rimraf, source-map-support, strip-ansi, tmp, uuid

## Available but not stable

| Builtin | State on 18.x | Stable since | Affects |
|---|---|---|---|
| `fetch()`, `FormData` | no flag since 18.0.0, experimental | 21.0.0 | axios, cross-fetch, form-data, got, node-fetch, request |
| `node:test` | experimental | 20.0.0 | jest, mocha, sinon |
| `util.parseArgs()` | 18.3.0, experimental | 20.0.0 | commander, minimist, yargs |
| `node --watch` | 18.11.0, experimental | 20.13.0 | nodemon |
| `fs.cp()` | experimental | 22.3.0 | fs-extra, ncp |

## Smaller changes

- 18.17.0: `AbortSignal.any()`
