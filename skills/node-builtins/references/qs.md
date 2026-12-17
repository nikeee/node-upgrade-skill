---
package: qs
builtin: URLSearchParams
min-node-version: 10.0.0
stability: stable
docs: https://nodejs.org/api/url.html#class-urlsearchparams
---

# qs -> URLSearchParams

Stable and global since Node 10.0.0.
Docs: [URLSearchParams](https://nodejs.org/api/url.html#class-urlsearchparams)

```js
// before
import qs from 'qs';
qs.stringify({ page: 2, q: 'a b' }); // 'page=2&q=a%20b'
qs.parse('page=2&q=a%20b');          // { page: '2', q: 'a b' }

// after
new URLSearchParams({ page: 2, q: 'a b' }).toString();   // 'page=2&q=a+b'
Object.fromEntries(new URLSearchParams('page=2&q=a+b')); // { page: '2', q: 'a b' }
```

## Gotchas

- No nesting: `qs.parse('a[b]=1&c[]=2')` gives `{ a: { b: '1' }, c: ['2'] }`. URLSearchParams gives the flat keys `'a[b]'` and `'c[]'`.
- Arrays: `qs.stringify({ a: [1, 2] })` gives `a[0]=1&a[1]=2`. A URLSearchParams array value is joined with a comma. Use `params.append('a', value)` per item and read with `params.getAll('a')`.
- `undefined` and `null` become the strings `'undefined'` and `'null'`. Filter them out first.
- Spaces are encoded as `+` instead of `%20`. Both forms decode correctly.
- `node:querystring` (stable) also covers flat objects and turns arrays into repeated keys: `querystring.stringify({ a: [1, 2] })` gives `a=1&a=2`.

## Keep qs if

- Either side uses bracket syntax for nested objects or arrays (Express extended query parser, Rails or PHP style APIs).
