---
package: form-data
builtin: FormData
min-node-version: 21.0.0
stability: stable
docs: https://nodejs.org/api/globals.html#class-formdata
---

# form-data -> FormData

Stable since Node 21.0.0. Available without a flag since 18.0.0 (experimental there).
Docs: [FormData](https://nodejs.org/api/globals.html#class-formdata)

```js
// before
import FormData from 'form-data';
const form = new FormData();
form.append('name', 'Ada');
form.append('file', fs.createReadStream('report.pdf'));
await axios.post(url, form, { headers: form.getHeaders() });

// after
import { openAsBlob } from 'node:fs';
const form = new FormData();
form.append('name', 'Ada');
form.append('file', await openAsBlob('report.pdf'), 'report.pdf');
await fetch(url, { method: 'POST', body: form });
```

## Gotchas

- Do not set `content-type` yourself. `fetch()` adds it with the multipart boundary. `getHeaders()`, `getBoundary()` and `pipe()` do not exist.
- Node streams cannot be appended. Use `fs.openAsBlob(path)` (stable since 22.17.0 / 24.0.0, added in 19.8.0) or `new Blob([buffer])`.
- The third argument of `append()` is a filename string, not an options object.

## Keep form-data if

- The body goes through a client that needs a Node stream (`http.request`, older axios versions).
