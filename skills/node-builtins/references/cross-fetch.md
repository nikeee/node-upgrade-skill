---
package: cross-fetch
builtin: fetch()
min-node-version: 21.0.0
stability: stable
docs: https://nodejs.org/api/globals.html#fetch
---

# cross-fetch -> fetch()

Stable since Node 21.0.0. Available without a flag since 18.0.0 (experimental there).
Docs: [fetch](https://nodejs.org/api/globals.html#fetch)

```js
// before
import fetch from 'cross-fetch';
// or: import 'cross-fetch/polyfill';

// after: delete the import. fetch, Headers, Request and Response are globals
// in Node.js and in browsers.
```

## Gotchas

- On Node.js cross-fetch delegates to node-fetch v2. Code that used its extras (`res.buffer()`, `res.body.pipe()`, the `agent` option) needs the changes described in [node-fetch.md](node-fetch.md).
- Same replacement for `isomorphic-fetch` and `isomorphic-unfetch`.

## Keep cross-fetch if

- Never. It is a pure polyfill.
