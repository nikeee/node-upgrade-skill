---
package: axios
builtin: fetch()
min-node-version: 21.0.0
stability: stable
docs: https://nodejs.org/api/globals.html#fetch
---

# axios -> fetch()

Stable since Node 21.0.0. Available without a flag since 18.0.0 (experimental there).
Docs: [fetch](https://nodejs.org/api/globals.html#fetch)

```js
// before
const { data } = await axios.get(`${base}/users`, { params: { page: 2 }, timeout: 5000 });
await axios.post(`${base}/users`, { name: 'Ada' });

// after
const res = await fetch(`${base}/users?${new URLSearchParams({ page: 2 })}`, {
  signal: AbortSignal.timeout(5000),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();

await fetch(`${base}/users`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ name: 'Ada' }),
});
```

## Gotchas

- `fetch()` resolves on 4xx and 5xx, axios rejects. Check `res.ok` wherever the code relies on `catch` or `err.response.status`. Errors you throw yourself have no `err.response` or `err.code`, which callers may read.
- No automatic JSON: call `res.json()`, and for request bodies set `content-type` and call `JSON.stringify()` yourself.
- No `timeout`, `params`, `baseURL`: use `AbortSignal.timeout(ms)` (rejects with `TimeoutError` instead of `ECONNABORTED`), `URLSearchParams`, `new URL(path, base)`.
- `HTTP_PROXY` / `HTTPS_PROXY` are ignored unless Node runs with `--use-env-proxy` or `NODE_USE_ENV_PROXY=1` (22.21.0 / 24.5.0, experimental).
- Codemod: `npx codemod @nodejs/axios-to-whatwg-fetch`. Review the error handling it generates.

## Keep axios if

- Interceptors, automatic retries or upload/download progress events are used.
- Many call sites depend on shared instance defaults and a small wrapper is not acceptable.
