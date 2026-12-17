---
node-line: 22
releases: 21.x, 22.x
full-support-from: 22.21.0
---

# Node.js 22

Releases 21.x and 22.x. Every replacement below works from Node 22.21.0 on. With a lower 22.x minimum, skip the rows above it.

## Became stable on this line

| Since | Builtin | Replaces |
|---|---|---|
| 21.0.0 | [`fetch()`](https://nodejs.org/api/globals.html#fetch) | [axios](../references/axios.md), [cross-fetch](../references/cross-fetch.md), [got](../references/got.md), [node-fetch](../references/node-fetch.md), [request](../references/request.md) |
| 21.0.0 | [`FormData`](https://nodejs.org/api/globals.html#class-formdata) | [form-data](../references/form-data.md) |
| 22.3.0 | [`fs.cp()`](https://nodejs.org/api/fs.html#fspromisescpsrc-dest-options) | [fs-extra](../references/fs-extra.md), [ncp](../references/ncp.md) |
| 22.4.0 | [`WebSocket`](https://nodejs.org/api/globals.html#class-websocket) (client only) | [ws](../references/ws.md) |
| 22.13.0 | [`util.styleText()`](https://nodejs.org/api/util.html#utilstyletextformat-text-options) | [chalk](../references/chalk.md) |
| 22.17.0 | [`fs.glob()`](https://nodejs.org/api/fs.html#fspromisesglobpattern-options) | [del](../references/del.md), [fast-glob](../references/fast-glob.md), [glob](../references/glob.md) |
| 22.20.0 | [`path.matchesGlob()`](https://nodejs.org/api/path.html#pathmatchesglobpath-pattern) | [minimatch](../references/minimatch.md) |
| 22.21.0 | [`--env-file`](https://nodejs.org/api/cli.html#--env-filefile), [`process.loadEnvFile()`](https://nodejs.org/api/process.html#processloadenvfilepath) | [dotenv](../references/dotenv.md) |

## Stable since earlier lines

Replaceable on every 22.x release. Details are in each `../references/<package>.md`, the exact versions in [node-20.md](node-20.md), [node-18.md](node-18.md) and [node-16.md](node-16.md):

abort-controller, chai, commander, debug, deep-equal, delay, get-stream, jest, lodash.clonedeep, lodash.isequal, make-dir, md5, minimist, mkdirp, mocha, nodemon, pify, pump, qs, query-string, recursive-readdir, rimraf, sinon, source-map-support, strip-ansi, tmp, uuid, yargs

## Available but not stable

| Builtin | State on 22.x | Stable since | Affects |
|---|---|---|---|
| `node:sqlite` | no flag since 22.13.0, active development | not yet (release candidate in 24.15.0) | better-sqlite3, sqlite3 |
| TypeScript type stripping | on by default since 22.18.0, release candidate | 24.12.0 | ts-node, tsx |
| `mock.timers` | experimental | 23.1.0 | jest, sinon |
| global `crypto` | experimental (import from `node:crypto` instead) | 23.0.0 | uuid |
| `--experimental-test-coverage`, `mock.module()` | experimental | not yet | jest |
| `--use-env-proxy` | 22.21.0, experimental | not yet | axios |

## Smaller changes

- 22.4.0: `allowNegative` option of `util.parseArgs()`
- 22.13.0: snapshot testing with `t.assert.snapshot()` is stable
- 22.14.0: glob patterns in the `exclude` option of `fs.glob()`
- 22.17.0: `assert.partialDeepStrictEqual()`, `fs.openAsBlob()`, `Readable.fromWeb()` and `dirent.parentPath` are stable
- 22.21.0: `--env-file-if-exists` and `util.parseEnv()` are stable
