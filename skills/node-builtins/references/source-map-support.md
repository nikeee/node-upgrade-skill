---
package: source-map-support
builtin: --enable-source-maps
min-node-version: 14.18.0
stability: stable
docs: https://nodejs.org/api/cli.html#--enable-source-maps
---

# source-map-support -> --enable-source-maps

Stable since Node 14.18.0 (15.x: 15.11.0). Added in 12.12.0 as experimental.
Docs: [--enable-source-maps](https://nodejs.org/api/cli.html#--enable-source-maps)

```js
// before
import 'source-map-support/register'; // or: require('source-map-support').install()

// after: delete the import and start Node with the flag
//   node --enable-source-maps dist/index.js
```

## Gotchas

- The flag has to reach the process. Where the command is not under your control (serverless, process managers) set `NODE_OPTIONS=--enable-source-maps`.
- Code that overrides `Error.prepareStackTrace` can prevent the mapping.
- Mapping happens when `error.stack` is read and adds latency in code that reads stacks very often.
- Running `.ts` files through type stripping needs no source maps at all (see [ts-node.md](ts-node.md)).

## Keep source-map-support if

- Its hooks are used (`retrieveSourceMap`, `handleUncaughtExceptions`), or the bundle also runs in browsers.
