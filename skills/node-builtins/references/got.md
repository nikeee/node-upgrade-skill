---
package: got
builtin: fetch()
min-node-version: 21.0.0
stability: stable
docs: https://nodejs.org/api/globals.html#fetch
---

# got -> fetch()

Stable since Node 21.0.0. Available without a flag since 18.0.0 (experimental there).
Docs: [fetch](https://nodejs.org/api/globals.html#fetch)

```js
// before
const data = await got(url, { searchParams: { q }, timeout: { request: 5000 } }).json();
const created = await got.post(url, { json: { name: 'Ada' } }).json();

// after
const res = await fetch(`${url}?${new URLSearchParams({ q })}`, {
  signal: AbortSignal.timeout(5000),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();

const created = await fetch(url, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ name: 'Ada' }),
}).then((r) => r.json());
```

## Gotchas

- got retries failed requests by default (2 retries for GET and other idempotent methods). `fetch()` never retries.
- got rejects with `HTTPError` on non-2xx responses. `fetch()` resolves: check `res.ok`.
- `got.stream(url)` becomes `res.body`, a web `ReadableStream`. Pipe it with `pipeline()` from `node:stream/promises`.

## Keep got if

- Hooks, pagination, retry policies, caching or `got.extend()` instances are used.
