---
node-line: 26
releases: 25.x, 26.x
full-support-from: 26.0.0
---

# Node.js 26

Releases 25.x and 26.x. Every stable replacement of the index works from Node 26.0.0 on.

## Became stable on this line

No package of the index became replaceable on this line.

## Stable since earlier lines

Replaceable on every 26.x release. Details are in each `../references/<package>.md`, the exact versions in [node-24.md](node-24.md), [node-22.md](node-22.md), [node-20.md](node-20.md), [node-18.md](node-18.md) and [node-16.md](node-16.md):

abort-controller, axios, chai, chalk, commander, cross-fetch, debug, deep-equal, del, delay, dotenv, fast-glob, form-data, fs-extra, get-stream, glob, got, jest, lodash.clonedeep, lodash.isequal, make-dir, md5, minimatch, minimist, mkdirp, mocha, ncp, node-fetch, nodemon, pify, pump, qs, query-string, recursive-readdir, request, rimraf, sinon, source-map-support, strip-ansi, tmp, ts-node, tsx, uuid, ws, yargs

## Available but not stable

| Builtin | State on 26.x | Stable since | Affects |
|---|---|---|---|
| [`node:sqlite`](https://nodejs.org/api/sqlite.html) | release candidate | not yet | [better-sqlite3](../references/better-sqlite3.md), [sqlite3](../references/sqlite3.md) |
| `--experimental-test-coverage`, `mock.module()` | experimental | not yet | jest |
| `--use-env-proxy` | experimental | not yet | axios |

## Smaller changes

- 25.0.0: the `recursive` option of `fs.rmdir()` is removed, use `fs.rm()`
- 26.0.0: `--experimental-transform-types` is removed
- 26.2.0: `stream.compose()` is stable
- 26.9.0: `maxDepth` option of `fs.glob()`
- 26.14.0: `node --test --watch` is stable
