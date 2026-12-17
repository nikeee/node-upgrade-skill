---
package: better-sqlite3
builtin: node:sqlite
min-node-version: 24.15.0
stability: release-candidate
docs: https://nodejs.org/api/sqlite.html
---

# better-sqlite3 -> node:sqlite

Not stable yet. Release candidate since Node 24.15.0 (25.x: 25.7.0). Usable without a flag since 22.13.0 / 23.4.0, but under active development there and with an `ExperimentalWarning`. Added in 22.5.0.
Docs: [node:sqlite](https://nodejs.org/api/sqlite.html)

```js
// before
import Database from 'better-sqlite3';
const db = new Database('app.db');
const insert = db.prepare('INSERT INTO notes (body) VALUES (?)');
const insertMany = db.transaction((items) => {
  for (const item of items) insert.run(item);
});
insertMany(items);

// after
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('app.db');
const insert = db.prepare('INSERT INTO notes (body) VALUES (?)');
db.exec('BEGIN');
try {
  for (const item of items) insert.run(item);
  db.exec('COMMIT');
} catch (err) {
  db.exec('ROLLBACK');
  throw err;
}
```

## Gotchas

- The `node:` prefix is required, `'sqlite'` does not resolve.
- `prepare()`, `run()`, `get()`, `all()` and `{ changes, lastInsertRowid }` match. Missing: `db.transaction()`, `db.pragma()` (use `db.exec('PRAGMA ...')`), `stmt.pluck()`, `stmt.raw()` (use `stmt.setReturnArrays(true)`, 22.16.0 / 24.0.0).
- Rows are objects with a `null` prototype, so `assert.deepStrictEqual(row, { id: 1 })` fails. Compare spread copies (`{ ...row }`).
- 64-bit integers: `stmt.setReadBigInts(true)` instead of `db.defaultSafeIntegers()`.
- `db.backup()` becomes `sqlite.backup(db, path)` (22.16.0 / 23.8.0).

## Keep better-sqlite3 if

- The project needs a stable API, or runs on Node below 24.15.0.
- `db.transaction()` (nested transactions, savepoints) is used widely.
