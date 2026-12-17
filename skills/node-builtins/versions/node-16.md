---
node-line: 16
releases: up to 16.x
full-support-from: 16.11.0
---

# Node.js 16 and older

End-of-life line. Every replacement below works from Node 16.11.0 on. With a lower minimum, skip the rows above it.

## Became stable on this line

| Since | Builtin | Replaces |
|---|---|---|
| 0.1.92 | [`crypto.createHash()`](https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options) | [md5](../references/md5.md) |
| 0.11.3 | [`util.debuglog()`](https://nodejs.org/api/util.html#utildebuglogsection-callback) | [debug](../references/debug.md) |
| 8.0.0 | [`util.promisify()`](https://nodejs.org/api/util.html#utilpromisifyoriginal) | [pify](../references/pify.md) |
| 9.0.0 | [`util.isDeepStrictEqual()`](https://nodejs.org/api/util.html#utilisdeepstrictequalval1-val2-options) | [deep-equal](../references/deep-equal.md), [lodash.isequal](../references/lodash.isequal.md) |
| 10.0.0 | [`URLSearchParams`](https://nodejs.org/api/url.html#class-urlsearchparams) | [qs](../references/qs.md), [query-string](../references/query-string.md) |
| 10.0.0 | [`fs.mkdtemp()`](https://nodejs.org/api/fs.html#fspromisesmkdtempprefix-options) | [tmp](../references/tmp.md) |
| 10.12.0 | [`fs.mkdir()`](https://nodejs.org/api/fs.html#fspromisesmkdirpath-options) with `recursive` | [make-dir](../references/make-dir.md), [mkdirp](../references/mkdirp.md) |
| 14.14.0 | [`fs.rm()`](https://nodejs.org/api/fs.html#fspromisesrmpath-options) | [rimraf](../references/rimraf.md) |
| 14.17.0 | [`crypto.randomUUID()`](https://nodejs.org/api/crypto.html#cryptorandomuuidoptions) | [uuid](../references/uuid.md) |
| 14.18.0 | [`--enable-source-maps`](https://nodejs.org/api/cli.html#--enable-source-maps) | [source-map-support](../references/source-map-support.md) |
| 15.0.0 | [`node:assert/strict`](https://nodejs.org/api/assert.html#strict-assertion-mode) | [chai](../references/chai.md) |
| 15.0.0 | [`stream.pipeline()`](https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-options) from `node:stream/promises` | [pump](../references/pump.md) |
| 15.4.0 | [`AbortController`](https://nodejs.org/api/globals.html#class-abortcontroller) | [abort-controller](../references/abort-controller.md) |
| 16.0.0 | [`timers/promises` `setTimeout()`](https://nodejs.org/api/timers.html#timerspromisessettimeoutdelay-value-options) | [delay](../references/delay.md) |
| 16.7.0 | [`node:stream/consumers`](https://nodejs.org/api/webstreams.html#utility-consumers) | [get-stream](../references/get-stream.md) |
| 16.11.0 | [`util.stripVTControlCharacters()`](https://nodejs.org/api/util.html#utilstripvtcontrolcharactersstr) | [strip-ansi](../references/strip-ansi.md) |

## Available but not stable

| Builtin | State on 16.x | Stable since | Affects |
|---|---|---|---|
| `fetch()`, `FormData` | 16.15.0, behind `--experimental-fetch` | 21.0.0 | axios, cross-fetch, form-data, got, node-fetch, request |
| `node:test` | 16.17.0, experimental | 20.0.0 | jest, mocha, sinon |
| `util.parseArgs()` | 16.17.0, experimental | 20.0.0 | commander, minimist, yargs |
| `node --watch` | 16.19.0, experimental | 20.13.0 | nodemon |
| `fs.cp()` | 16.7.0, experimental | 22.3.0 | fs-extra, ncp |

## Smaller changes

- 16.14.0: `AbortSignal.timeout()`
