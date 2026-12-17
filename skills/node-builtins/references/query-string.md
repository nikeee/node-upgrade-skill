---
package: query-string
builtin: URLSearchParams
min-node-version: 10.0.0
stability: stable
docs: https://nodejs.org/api/url.html#class-urlsearchparams
---

# query-string -> URLSearchParams

Stable and global since Node 10.0.0.
Docs: [URLSearchParams](https://nodejs.org/api/url.html#class-urlsearchparams)

```js
// before
import queryString from 'query-string';
queryString.stringify({ q: 'a b', tag: ['x', 'y'] }); // 'q=a%20b&tag=x&tag=y'
queryString.parse('?q=a%20b&tag=x&tag=y');            // { q: 'a b', tag: ['x', 'y'] }

// after
const params = new URLSearchParams({ q: 'a b' });
for (const tag of ['x', 'y']) params.append('tag', tag);
params.toString();                                     // 'q=a+b&tag=x&tag=y'

const parsed = new URLSearchParams('?q=a%20b&tag=x&tag=y');
parsed.get('q');                                       // 'a b'
parsed.getAll('tag');                                  // ['x', 'y']
```

## Gotchas

- An array value is joined with a comma (`tag=x%2Cy`). Append each item instead.
- `Object.fromEntries(params)` keeps only the last value of a repeated key. Use `getAll()`.
- `undefined` and `null` become the strings `'undefined'` and `'null'`. query-string skips them: filter first.
- Spaces are encoded as `+` instead of `%20`. Both forms decode correctly.
- No `arrayFormat`, `parseNumbers`, `parseBooleans`. Keys are not sorted (query-string sorts by default): call `params.sort()`.
- `parseUrl()` and `stringifyUrl()` become `new URL(href)` and `url.searchParams`.

## Keep query-string if

- A non-default `arrayFormat` (`bracket`, `index`, `comma`) or value type parsing is used.
