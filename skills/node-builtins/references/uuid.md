---
package: uuid
builtin: crypto.randomUUID()
min-node-version: 14.17.0
stability: stable
docs: https://nodejs.org/api/crypto.html#cryptorandomuuidoptions
---

# uuid -> crypto.randomUUID()

Stable since Node 14.17.0 (15.x: 15.6.0).
Docs: [crypto.randomUUID()](https://nodejs.org/api/crypto.html#cryptorandomuuidoptions)

```js
// before
import { v4 as uuidv4 } from 'uuid';
const id = uuidv4();

// after
import { randomUUID } from 'node:crypto';
const id = randomUUID();
```

## Gotchas

- Import it from `node:crypto`. The global `crypto.randomUUID()` needs 19.0.0 and is stable only since 23.0.0.
- `randomUUID()` produces version 4 only. Version 7: `crypto.randomUUIDv7()` (24.16.0 / 26.1.0).
- No builtin for `validate()`, `version()`, `parse()`, `stringify()` or `NIL`. `validate()` in uuid 11 is this test (versions 1 to 8, nil and max UUID):

```js
const UUID = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i;
const isValid = typeof id === 'string' && UUID.test(id);
```

## Keep uuid if

- Versions 1, 3, 5 or 6 are generated, or version 7 below Node 24.16.0.
- `validate()` or `parse()` are used and a local regular expression is not acceptable.
