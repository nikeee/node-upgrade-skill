---
package: get-stream
builtin: node:stream/consumers
min-node-version: 16.7.0
stability: stable
docs: https://nodejs.org/api/webstreams.html#utility-consumers
---

# get-stream -> node:stream/consumers

Stable since Node 16.7.0.
Docs: [utility consumers](https://nodejs.org/api/webstreams.html#utility-consumers)

```js
// before
import getStream, { getStreamAsBuffer } from 'get-stream';
const body = await getStream(stream);
const bytes = await getStreamAsBuffer(stream);

// after
import { text, buffer, json } from 'node:stream/consumers';
const body = await text(stream);
const bytes = await buffer(stream);
```

## Gotchas

- No `maxBuffer`: the whole stream is held in memory. Enforce a size limit yourself for untrusted input.
- On failure there is no `error.bufferedData` with the partial content.
- Accepts Node streams, web streams and async iterables. Also available: `json()`, `arrayBuffer()`, `blob()`.
- Same replacement for `concat-stream` and `stream-to-string`.

## Keep get-stream if

- `maxBuffer` protects against oversized input (for HTTP request bodies see also `raw-body`).
