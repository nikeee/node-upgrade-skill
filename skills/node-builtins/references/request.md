---
package: request
builtin: fetch()
min-node-version: 21.0.0
stability: stable
docs: https://nodejs.org/api/globals.html#fetch
---

# request -> fetch()

Stable since Node 21.0.0. Available without a flag since 18.0.0 (experimental there). The `request` package is deprecated since 2020.
Docs: [fetch](https://nodejs.org/api/globals.html#fetch)

```js
// before
request({ url, qs: { q }, json: true }, (err, res, body) => {
  if (err) return callback(err);
  if (res.statusCode !== 200) return callback(new Error(`HTTP ${res.statusCode}`));
  callback(null, body);
});

// after
const res = await fetch(`${url}?${new URLSearchParams({ q })}`);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const body = await res.json();
```

## Gotchas

- The callback API becomes promise based, so callers have to become `async`.
- `res.statusCode` becomes `res.status`. Neither library rejects on 4xx or 5xx.
- `request(url).pipe(dest)` becomes `await pipeline(res.body, dest)` from `node:stream/promises`.
- `form:` becomes `body: new URLSearchParams(data)`, `formData:` becomes a `FormData` body, `auth:` becomes an `Authorization` header.
- Cookie jars (`jar: true`) and OAuth signing have no builtin equivalent.
- Same replacement for `request-promise` and `request-promise-native`.

## Keep request if

- Never for new code. Postpone only when cookie jars or OAuth signing are in use.
