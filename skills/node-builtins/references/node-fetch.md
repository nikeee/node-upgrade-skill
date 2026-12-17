---
package: node-fetch
builtin: fetch()
min-node-version: 21.0.0
stability: stable
docs: https://nodejs.org/api/globals.html#fetch
---

# node-fetch -> fetch()

Stable since Node 21.0.0. Available without a flag since 18.0.0 (experimental there).
Docs: [fetch](https://nodejs.org/api/globals.html#fetch)

```js
// before
import fetch, { Headers } from 'node-fetch';

// after: delete the import. fetch, Headers, Request, Response and FormData are globals.
const res = await fetch(url);
```

## Gotchas

- `res.body` is a web `ReadableStream`, not a Node stream. `res.body.pipe(dest)` becomes `await pipeline(res.body, dest)` from `node:stream/promises`, or wrap it with `Readable.fromWeb(res.body)`.
- `res.buffer()` does not exist: `Buffer.from(await res.arrayBuffer())`.
- The `agent` option (proxy, custom TLS, keep-alive tuning) is not supported.
- node-fetch extensions are gone: `timeout` (v2) becomes `signal: AbortSignal.timeout(ms)`, and `size`, `follow`, `compress` have no equivalent.

## Keep node-fetch if

- Requests depend on a custom `agent`.
