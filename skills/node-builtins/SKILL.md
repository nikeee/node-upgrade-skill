---
name: node-builtins
description: Use when a Node.js project should get leaner by dropping npm dependencies, when auditing package.json for packages that Node.js now covers natively, when a project should adopt the builtin APIs of a given Node.js version (for example "bring this to Node 22"), or before adding packages such as axios, node-fetch, dotenv, nodemon, chalk, glob, rimraf, uuid, yargs, jest, mocha, ts-node, tsx or fs-extra.
---

# Node.js builtins instead of npm packages

Each row maps one npm package to the Node.js builtin that covers its common case. The migration notes live in `references/<package>.md`. Read only the ones the project uses.

## Workflow

1. Find the lowest Node.js version the project must run on: `engines.node`, `.nvmrc`, `.node-version`, Dockerfile, CI matrix. The local `node --version` does not count. If it cannot be determined, ask. If nobody can answer, assume the oldest Node.js LTS line still maintained and say so in the report.
2. Match `dependencies` and `devDependencies` against the index.
3. Compare versions using the index, not memory. **Min Node** is the first release in which the builtin is stable (no flag, no `ExperimentalWarning`). If the project is below it, keep the package and name the Node.js version that would allow the replacement. Raise `engines` only when the task is an upgrade (next section).
4. Read `references/<package>.md` and check its "Keep" list against how the code really uses the package (grep the imports).
5. Replace, remove the package and its `@types/*` from package.json, run the tests. Without tests, start the program once and exercise the changed paths.
6. Report per package: replaced or kept, and why.

A feature backported to an LTS line became stable later on the next line (for example 22.13.0 and 23.5.0). The reference file lists both versions.

Package not in the index: use the `replacements-fyi` skill.

## Upgrade to a Node.js line

For requests such as "bring this project to the API level of Node 22":

1. Read `versions/node-<line>.md`. There is one file per LTS line. Odd releases are folded into the next one (21.x is part of `node-22.md`).
2. Match package.json against its sections "Became stable on this line" and "Stable since earlier lines". Leave "Available but not stable" alone unless experimental APIs were asked for.
3. For every match continue with steps 4 to 6 of the workflow above.
4. Last, raise `engines.node`, `.nvmrc`, the Docker base image and the CI matrix: to the highest "Since" version among the replacements actually made, and at least to `<line>.0.0`. **Full support from** is that value when every row of the line is applied.

| Line | File | Full support from |
|---|---|---|
| 16 and older (end-of-life) | [node-16.md](versions/node-16.md) | 16.11.0 |
| 18 (end-of-life) | [node-18.md](versions/node-18.md) | 18.17.0 |
| 20 (end-of-life) | [node-20.md](versions/node-20.md) | 20.13.0 |
| 22 | [node-22.md](versions/node-22.md) | 22.21.0 |
| 24 | [node-24.md](versions/node-24.md) | 24.12.0 |
| 26 | [node-26.md](versions/node-26.md) | 26.0.0 |

## Index

| Package | Builtin | Min Node | Reference |
|---|---|---|---|
| abort-controller | [`AbortController`](https://nodejs.org/api/globals.html#class-abortcontroller) | 15.4.0 | [abort-controller.md](references/abort-controller.md) |
| axios | [`fetch()`](https://nodejs.org/api/globals.html#fetch) | 21.0.0 | [axios.md](references/axios.md) |
| better-sqlite3 | [`node:sqlite`](https://nodejs.org/api/sqlite.html) | 24.15.0 (release candidate) | [better-sqlite3.md](references/better-sqlite3.md) |
| chai | [`node:assert/strict`](https://nodejs.org/api/assert.html#strict-assertion-mode) | 15.0.0 | [chai.md](references/chai.md) |
| chalk | [`util.styleText()`](https://nodejs.org/api/util.html#utilstyletextformat-text-options) | 22.13.0 | [chalk.md](references/chalk.md) |
| commander | [`util.parseArgs()`](https://nodejs.org/api/util.html#utilparseargsconfig) | 20.0.0 | [commander.md](references/commander.md) |
| cross-fetch | [`fetch()`](https://nodejs.org/api/globals.html#fetch) | 21.0.0 | [cross-fetch.md](references/cross-fetch.md) |
| debug | [`util.debuglog()`](https://nodejs.org/api/util.html#utildebuglogsection-callback) | 0.11.3 | [debug.md](references/debug.md) |
| deep-equal | [`util.isDeepStrictEqual()`](https://nodejs.org/api/util.html#utilisdeepstrictequalval1-val2-options) | 9.0.0 | [deep-equal.md](references/deep-equal.md) |
| del | [`fs.glob()`](https://nodejs.org/api/fs.html#fspromisesglobpattern-options) + [`fs.rm()`](https://nodejs.org/api/fs.html#fspromisesrmpath-options) | 22.17.0 | [del.md](references/del.md) |
| delay | [`timers/promises` `setTimeout()`](https://nodejs.org/api/timers.html#timerspromisessettimeoutdelay-value-options) | 16.0.0 | [delay.md](references/delay.md) |
| dotenv | [`--env-file`](https://nodejs.org/api/cli.html#--env-filefile), [`process.loadEnvFile()`](https://nodejs.org/api/process.html#processloadenvfilepath) | 22.21.0 | [dotenv.md](references/dotenv.md) |
| fast-glob | [`fs.glob()`](https://nodejs.org/api/fs.html#fspromisesglobpattern-options) | 22.17.0 | [fast-glob.md](references/fast-glob.md) |
| form-data | [`FormData`](https://nodejs.org/api/globals.html#class-formdata) | 21.0.0 | [form-data.md](references/form-data.md) |
| fs-extra | [`node:fs/promises`](https://nodejs.org/api/fs.html#promises-api) | 22.3.0 | [fs-extra.md](references/fs-extra.md) |
| get-stream | [`node:stream/consumers`](https://nodejs.org/api/webstreams.html#utility-consumers) | 16.7.0 | [get-stream.md](references/get-stream.md) |
| glob | [`fs.glob()`](https://nodejs.org/api/fs.html#fspromisesglobpattern-options) | 22.17.0 | [glob.md](references/glob.md) |
| got | [`fetch()`](https://nodejs.org/api/globals.html#fetch) | 21.0.0 | [got.md](references/got.md) |
| jest | [`node:test`](https://nodejs.org/api/test.html) | 20.0.0 | [jest.md](references/jest.md) |
| lodash.clonedeep | [`structuredClone()`](https://nodejs.org/api/globals.html#structuredclonevalue-options) | 17.0.0 | [lodash.clonedeep.md](references/lodash.clonedeep.md) |
| lodash.isequal | [`util.isDeepStrictEqual()`](https://nodejs.org/api/util.html#utilisdeepstrictequalval1-val2-options) | 9.0.0 | [lodash.isequal.md](references/lodash.isequal.md) |
| make-dir | [`fs.mkdir()`](https://nodejs.org/api/fs.html#fspromisesmkdirpath-options) | 10.12.0 | [make-dir.md](references/make-dir.md) |
| md5 | [`crypto.createHash()`](https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options) | 0.1.92 | [md5.md](references/md5.md) |
| minimatch | [`path.matchesGlob()`](https://nodejs.org/api/path.html#pathmatchesglobpath-pattern) | 22.20.0 | [minimatch.md](references/minimatch.md) |
| minimist | [`util.parseArgs()`](https://nodejs.org/api/util.html#utilparseargsconfig) | 20.0.0 | [minimist.md](references/minimist.md) |
| mkdirp | [`fs.mkdir()`](https://nodejs.org/api/fs.html#fspromisesmkdirpath-options) | 10.12.0 | [mkdirp.md](references/mkdirp.md) |
| mocha | [`node:test`](https://nodejs.org/api/test.html) | 20.0.0 | [mocha.md](references/mocha.md) |
| ncp | [`fs.cp()`](https://nodejs.org/api/fs.html#fspromisescpsrc-dest-options) | 22.3.0 | [ncp.md](references/ncp.md) |
| node-fetch | [`fetch()`](https://nodejs.org/api/globals.html#fetch) | 21.0.0 | [node-fetch.md](references/node-fetch.md) |
| nodemon | [`node --watch`](https://nodejs.org/api/cli.html#--watch) | 20.13.0 | [nodemon.md](references/nodemon.md) |
| pify | [`util.promisify()`](https://nodejs.org/api/util.html#utilpromisifyoriginal) | 8.0.0 | [pify.md](references/pify.md) |
| pump | [`stream.pipeline()`](https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-options) | 15.0.0 | [pump.md](references/pump.md) |
| qs | [`URLSearchParams`](https://nodejs.org/api/url.html#class-urlsearchparams) | 10.0.0 | [qs.md](references/qs.md) |
| query-string | [`URLSearchParams`](https://nodejs.org/api/url.html#class-urlsearchparams) | 10.0.0 | [query-string.md](references/query-string.md) |
| recursive-readdir | [`fs.readdir()`](https://nodejs.org/api/fs.html#fspromisesreaddirpath-options) | 18.17.0 | [recursive-readdir.md](references/recursive-readdir.md) |
| request | [`fetch()`](https://nodejs.org/api/globals.html#fetch) | 21.0.0 | [request.md](references/request.md) |
| rimraf | [`fs.rm()`](https://nodejs.org/api/fs.html#fspromisesrmpath-options) | 14.14.0 | [rimraf.md](references/rimraf.md) |
| sinon | [`node:test` `mock`](https://nodejs.org/api/test.html#mocking) | 20.0.0 | [sinon.md](references/sinon.md) |
| source-map-support | [`--enable-source-maps`](https://nodejs.org/api/cli.html#--enable-source-maps) | 14.18.0 | [source-map-support.md](references/source-map-support.md) |
| sqlite3 | [`node:sqlite`](https://nodejs.org/api/sqlite.html) | 24.15.0 (release candidate) | [sqlite3.md](references/sqlite3.md) |
| strip-ansi | [`util.stripVTControlCharacters()`](https://nodejs.org/api/util.html#utilstripvtcontrolcharactersstr) | 16.11.0 | [strip-ansi.md](references/strip-ansi.md) |
| tmp | [`fs.mkdtemp()`](https://nodejs.org/api/fs.html#fspromisesmkdtempprefix-options) | 10.0.0 | [tmp.md](references/tmp.md) |
| ts-node | [type stripping](https://nodejs.org/api/typescript.html#type-stripping) | 24.12.0 | [ts-node.md](references/ts-node.md) |
| tsx | [type stripping](https://nodejs.org/api/typescript.html#type-stripping) | 24.12.0 | [tsx.md](references/tsx.md) |
| uuid | [`crypto.randomUUID()`](https://nodejs.org/api/crypto.html#cryptorandomuuidoptions) | 14.17.0 | [uuid.md](references/uuid.md) |
| ws | [`WebSocket`](https://nodejs.org/api/globals.html#class-websocket) (client only) | 22.4.0 | [ws.md](references/ws.md) |
| yargs | [`util.parseArgs()`](https://nodejs.org/api/util.html#utilparseargsconfig) | 20.0.0 | [yargs.md](references/yargs.md) |
