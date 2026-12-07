# Chapter 6 — Utility types

## Purpose

Utility types derive a contract from another type so related structures stay synchronized. They transform static types only; they do not modify objects or fill values at runtime.

### File study: `06-utility-types/src/index.ts`

`Chai` has three required fields. `Partial<Chai>` makes all optional; `updateChai({price: 25})` logs `{ price: 25 }`. This is appropriate for patch inputs only if the service separately decides how to merge and validate the patch.

`ChaiOrder` declares optional `name` and `quantity`; `Required<ChaiOrder>` makes both required for `placeOrder`, but the function is never called. Required does not create missing fields.

`Pick<Chai2, "name" | "price">` produces a type containing those two fields; `chaiInfo` conforms. `ChaiNew` includes `secretingredients`, but `PublicChai` mistakenly applies `Omit` to `Chai` and a key not present on it. Correct: `Omit<ChaiNew, "secretingredients">`.

## Comparison and examples

| Utility | Effect | Typical use |
|---|---|---|
| `Partial<T>` | Every property optional | Patch DTO |
| `Required<T>` | Every property required | Complete config/input |
| `Pick<T, K>` | Keep selected keys | List/read projection |
| `Omit<T, K>` | Remove selected keys | Public view excluding internal field |

**Teaching example:**
```ts
type User = { id: string; email: string; passwordHash: string };
type PublicUser = Omit<User, "passwordHash">;
type UserPatch = Partial<Pick<User, "email">>;
```

Backend warning: deriving `PublicUser` is compile-time help, not redaction. Explicitly construct the public response so secrets are not serialized accidentally. `Partial` can create invalid intermediate state; validate business invariants after merging.

**Interview Q&A:** Does `Omit` delete a field at runtime? No. Does `Required` populate fields? No. Why can `Partial` be dangerous for domain entities? It may permit incomplete states.

**Practice:** Create a safe public user projection, a profile patch, and a complete creation DTO; fix the original alias and explain why type derivation alone does not protect secrets.
