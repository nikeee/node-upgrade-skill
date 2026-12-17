---
package: delay
builtin: timers/promises setTimeout()
min-node-version: 16.0.0
stability: stable
docs: https://nodejs.org/api/timers.html#timerspromisessettimeoutdelay-value-options
---

# delay -> timers/promises setTimeout()

Stable since Node 16.0.0. Added in 15.0.0 as experimental.
Docs: [timersPromises.setTimeout()](https://nodejs.org/api/timers.html#timerspromisessettimeoutdelay-value-options)

```js
// before
import delay from 'delay';
await delay(1000);

// after
import { setTimeout as sleep } from 'node:timers/promises';
await sleep(1000);
```

## Gotchas

- `delay(ms, { value })` becomes `sleep(ms, value)`.
- `delay(ms, { signal })` becomes `sleep(ms, undefined, { signal })`. It rejects with an `AbortError`.
- No random range (`delay.range()`, `rangeDelay()`), no `delay.reject()` and no `clearDelay()`.
- Same replacement for `sleep-promise` and hand-written `new Promise((r) => setTimeout(r, ms))` helpers.

## Keep delay if

- Never.
