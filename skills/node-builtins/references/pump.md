---
package: pump
builtin: stream.pipeline()
min-node-version: 15.0.0
stability: stable
docs: https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-options
---

# pump -> stream.pipeline()

Promise version (`node:stream/promises`) stable since Node 15.0.0. The callback version `stream.pipeline()` exists since 10.0.0.
Docs: [pipeline()](https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-options)

```js
// before
import pump from 'pump';
pump(source, transform, destination, (err) => { /* ... */ });

// after
import { pipeline } from 'node:stream/promises';
await pipeline(source, transform, destination);
```

## Gotchas

- Drop-in for callback code: `import { pipeline } from 'node:stream'` has the same signature as pump.
- Like pump, `pipeline()` destroys all streams when one of them fails.
- Transforms may be async generator functions, which often replaces `through2`.
- `end-of-stream` becomes `finished()` from `node:stream/promises` (callback version since 10.0.0).

## Keep pump if

- Never.
