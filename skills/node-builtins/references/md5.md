---
package: md5
builtin: crypto.createHash()
min-node-version: 0.1.92
stability: stable
docs: https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options
---

# md5 -> crypto.createHash()

Stable since Node 0.1.92.
Docs: [crypto.createHash()](https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options)

```js
// before
import md5 from 'md5';
const digest = md5(value);

// after
import { createHash } from 'node:crypto';
const digest = createHash('md5').update(value).digest('hex');
```

## Gotchas

- `md5(value, { asBytes: true })` becomes `.digest()`, which returns a `Buffer`.
- One-shot alternative: `crypto.hash('md5', value)` (stable since 24.13.1 / 25.5.0, added in 20.12.0 / 21.7.0).
- MD5 is fine for checksums and cache keys, never for passwords or signatures.
- Same pattern for `sha1`, `js-sha256`, `md5-hex`, `hasha` and the hash functions of `crypto-js`: change the algorithm name.

## Keep md5 if

- The code also runs in browsers without a bundler polyfill for `node:crypto`.
